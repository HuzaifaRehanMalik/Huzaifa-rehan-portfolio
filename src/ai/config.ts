export const aiConfig = {
  openRouterApiKey: process.env.OPENROUTER_API_KEY ?? "",
  openRouterBaseUrl:
    process.env.OPENROUTER_BASE_URL ?? "https://openrouter.ai/api/v1",
  // Free models must support tool calling, or the agent can't search the portfolio.
  modelName:
    process.env.OPENROUTER_MODEL ?? "nvidia/nemotron-3.5-lightning:free",
  // Free models are often rate-limited; OpenRouter tries these in order when the main one fails.
  fallbackModels: (
    process.env.OPENROUTER_FALLBACK_MODELS ??
    "nvidia/nemotron-3.5-super-vl:free,recursive/flint-v1.1:free"
  )
    .split(",")
    .map((model) => model.trim())
    .filter(Boolean),
  embeddingModel:
    process.env.EMBEDDING_MODEL ?? "nvidia/nemotron-3.5-embed-1b:free",
  qdrantUrl: process.env.QDRANT_URL ?? "http://localhost:6333",
  qdrantApiKey: process.env.QDRANT_API_KEY,
  qdrantCollection:
    process.env.QDRANT_COLLECTION ?? "portfolio_knowledge_base",
  retrievalLimit: Number(process.env.RETRIEVAL_LIMIT ?? 6),
} as const;

export function assertAiConfig() {
  const missing = [];

  if (!aiConfig.openRouterApiKey) missing.push("OPENROUTER_API_KEY");
  if (!aiConfig.qdrantUrl) missing.push("QDRANT_URL");

  if (missing.length > 0) {
    throw new Error(`Missing required environment variables: ${missing.join(", ")}`);
  }
}
