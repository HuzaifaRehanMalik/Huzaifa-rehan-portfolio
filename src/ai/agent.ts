import {
  Agent,
  OpenAIProvider,
  run,
  setDefaultModelProvider,
  setTracingDisabled,
} from "@openai/agents";
import { aiConfig } from "@/ai/config";
import { getAiClient } from "@/ai/openrouter";
import { portfolioAssistantInstructions } from "@/ai/instructions";
import { searchPortfolio } from "@/ai/tools";

let providerReady = false;

function configureModelProvider() {
  const openAIClient = getAiClient();

  if (providerReady) return;

  // OpenRouter via its OpenAI-compatible Chat Completions endpoint.
  setDefaultModelProvider(
    new OpenAIProvider({
      openAIClient,
      useResponses: false,
    }),
  );

  // Trace export goes to OpenAI's platform and needs an OpenAI key, which this setup doesn't use.
  setTracingDisabled(true);

  providerReady = true;
}

export function createPortfolioAssistant() {
  configureModelProvider();

  return new Agent({
    name: "Portfolio Assistant",
    model: aiConfig.modelName,
    instructions: portfolioAssistantInstructions,
    tools: [searchPortfolio],
    modelSettings: {
      // OpenRouter's fallback list, sent in the request body.
      providerData: { models: [aiConfig.modelName, ...aiConfig.fallbackModels] },
    },
  });
}

export async function streamPortfolioAssistantResponse(
  messages: { role: "user" | "assistant"; content: string }[],
  signal?: AbortSignal,
) {
  const agent = createPortfolioAssistant();
  const transcript = messages
    .map((message) => `${message.role === "user" ? "User" : "Assistant"}: ${message.content}`)
    .join("\n\n");

  return run(agent, transcript, {
    stream: true,
    maxTurns: 4,
    signal,
  });
}

