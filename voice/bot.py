"""Voice prototype: a fast talker in front of the user's OpenClaw assistant.

The talker (Claude Haiku) holds the conversation in a voice style and hands
real tasks to the OpenClaw assistant through its Gateway, then speaks the
result. Streaming speech-to-text (Deepgram), smart turn detection and
streaming voice (Cartesia) keep it quick and natural, like an assistant in your ear.

Run:  python bot.py   then open the printed link in a browser.
"""

import os
from pathlib import Path

from dotenv import load_dotenv
from loguru import logger

from pipecat.adapters.llm.schemas.function_schema import FunctionSchema
from pipecat.adapters.llm.schemas.tools_schema import ToolsSchema
from pipecat.audio.vad.silero import SileroVADAnalyzer
from pipecat.frames.frames import LLMMessagesAppendFrame
from pipecat.pipeline.pipeline import Pipeline
from pipecat.pipeline.worker import PipelineParams, PipelineWorker
from pipecat.processors.aggregators.llm_context import LLMContext
from pipecat.processors.aggregators.llm_response_universal import (
    LLMContextAggregatorPair,
    LLMUserAggregatorParams,
)
from pipecat.runner.types import RunnerArguments
from pipecat.runner.utils import create_transport
from pipecat.services.anthropic.llm import AnthropicLLMService
from pipecat.services.cartesia.tts import CartesiaTTSService
from pipecat.services.deepgram.stt import DeepgramSTTService
from pipecat.services.llm_service import FunctionCallParams
from pipecat.services.openclaw.client import OpenClawGatewayClient, collect_result
from pipecat.transports.base_transport import TransportParams
from pipecat.workers.runner import WorkerRunner

from prompt import build_system_prompt

load_dotenv(override=True)

WORKSPACE = Path(os.getenv("ASSISTANT_WORKSPACE", "~/.openclaw/workspace-assistant")).expanduser()
OPENCLAW_URL = os.getenv("OPENCLAW_URL", "ws://127.0.0.1:18789")
OPENCLAW_SESSION = os.getenv("OPENCLAW_SESSION", "agent:assistant:main")
VOICE_MODEL = os.getenv("VOICE_MODEL", "claude-haiku-5-5")
STT_LANGUAGE = os.getenv("STT_LANGUAGE", "multi")
ASSISTANT_TIMEOUT_SECS = float(os.getenv("ASSISTANT_TIMEOUT_SECS", "180"))

# Framing for every task handed to the assistant. The Gateway marks outside
# callers as untrusted; this tells the assistant what the channel is and how to answer.
TASK_FRAME = (
    "[This request comes from the user's own voice app, which speaks your reply aloud. "
    "Do not comment on how the message arrived. Reply in plain text, short, no markdown or "
    "tables. Keep your usual rules: propose anything that sends, books or buys and wait for "
    "the user's yes.]\n\n"
)

ASK_ASSISTANT = FunctionSchema(
    name="ask_assistant",
    description=(
        "Hand a task to the user's full personal assistant, which has their skills, memory, "
        "calendar, inbox, shopping and bookings. Use it for anything about the user's own "
        "world or that does something. Returns the assistant's answer."
    ),
    properties={
        "task": {
            "type": "string",
            "description": "The task, self-contained, in the user's words plus needed detail.",
        }
    },
    required=["task"],
)


def make_ask_assistant(client: OpenClawGatewayClient):
    async def ask_assistant(params: FunctionCallParams):
        task = str(params.arguments.get("task", "")).strip()
        if not task:
            await params.result_callback({"status": "failed", "answer": "No task given."})
            return
        logger.info(f"ask_assistant: {task}")
        try:
            run = await client.start(TASK_FRAME + task)
            result = await collect_result(client.events(run))
            await params.result_callback({"status": result.status, "answer": result.summary})
        except Exception as e:  # report, don't crash the call
            logger.exception("ask_assistant failed")
            await params.result_callback(
                {"status": "failed", "answer": f"The assistant could not be reached: {e}"}
            )

    return ask_assistant


async def run_bot(transport, runner_args: RunnerArguments):
    stt = DeepgramSTTService(
        api_key=os.environ["DEEPGRAM_API_KEY"],
        settings=DeepgramSTTService.Settings(model="nova-3", language=STT_LANGUAGE),
    )
    tts = CartesiaTTSService(
        api_key=os.environ["CARTESIA_API_KEY"],
        settings=CartesiaTTSService.Settings(voice=os.environ["CARTESIA_VOICE_ID"]),
    )
    llm = AnthropicLLMService(
        api_key=os.environ["ANTHROPIC_API_KEY"],
        settings=AnthropicLLMService.Settings(
            model=VOICE_MODEL,
            system_instruction=build_system_prompt(WORKSPACE),
            max_tokens=400,
            enable_prompt_caching=True,
        ),
    )

    openclaw = OpenClawGatewayClient(
        url=OPENCLAW_URL,
        token=os.getenv("OPENCLAW_TOKEN"),
        session_key=OPENCLAW_SESSION,
        run_timeout=ASSISTANT_TIMEOUT_SECS,
    )
    # cancel_on_interruption=False: the user can keep talking while the assistant works.
    llm.register_function(
        "ask_assistant",
        make_ask_assistant(openclaw),
        cancel_on_interruption=False,
        timeout_secs=ASSISTANT_TIMEOUT_SECS + 10,
    )

    context = LLMContext(tools=ToolsSchema(standard_tools=[ASK_ASSISTANT]))
    aggregators = LLMContextAggregatorPair(
        context,
        # Default turn strategies: VAD to start, the local smart-turn model to decide
        # when the user has finished speaking.
        user_params=LLMUserAggregatorParams(vad_analyzer=SileroVADAnalyzer()),
    )

    pipeline = Pipeline(
        [
            transport.input(),
            stt,
            aggregators.user(),
            llm,
            tts,
            transport.output(),
            aggregators.assistant(),
        ]
    )

    worker = PipelineWorker(
        pipeline,
        params=PipelineParams(enable_metrics=True, enable_usage_metrics=True),
        idle_timeout_secs=runner_args.pipeline_idle_timeout_secs,
    )

    @transport.event_handler("on_client_connected")
    async def on_client_connected(transport, client):
        await worker.queue_frames(
            [
                LLMMessagesAppendFrame(
                    messages=[
                        {
                            "role": "user",
                            "content": "(The user just connected. Greet them in a few words.)",
                        }
                    ],
                    run_llm=True,
                )
            ]
        )

    @transport.event_handler("on_client_disconnected")
    async def on_client_disconnected(transport, client):
        await worker.cancel()
        await openclaw.disconnect()

    runner = WorkerRunner(handle_sigint=runner_args.handle_sigint)
    await runner.run(worker)


async def bot(runner_args: RunnerArguments):
    transport = await create_transport(
        runner_args,
        {"webrtc": lambda: TransportParams(audio_in_enabled=True, audio_out_enabled=True)},
    )
    await run_bot(transport, runner_args)


if __name__ == "__main__":
    from pipecat.runner.run import main

    main()
