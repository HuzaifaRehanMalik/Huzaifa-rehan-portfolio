import OpenAI from "openai";
import { aiConfig, assertAiConfig } from "@/ai/config";

let openRouterClient: OpenAI | null = null;

// OpenRouter through its OpenAI-compatible API, shared by the agent and embeddings.
export function getAiClient() {
  assertAiConfig();

  if (!openRouterClient) {
    openRouterClient = new OpenAI({
      apiKey: aiConfig.openRouterApiKey,
      baseURL: aiConfig.openRouterBaseUrl,
    });
  }

  return openRouterClient;
}
