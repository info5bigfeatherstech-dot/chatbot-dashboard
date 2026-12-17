export const AVAILABLE_MODELS = [
  {
    id: "GPT-6",
    name: "GPT-6",
    description:
      "Flagship reasoning & tool-calling model for complex multi-step ecommerce workflows.",
    supportsTemperature: true,
    maxContext: "256K",
  },
  {
    id: "GPT-5.6",
    name: "GPT-5.6",
    description:
      "Balanced production model optimized for low-latency product discovery and support.",
    supportsTemperature: true,
    maxContext: "128K",
  },
  {
    id: "GPT-5.5",
    name: "GPT-5.5",
    description:
      "High-throughput economical model suited for policy lookups and simple Q&A.",
    supportsTemperature: true,
    maxContext: "64K",
  },
];

export const INITIAL_MODEL_CONFIG = {
  provider: "OpenAI",
  connectionStatus: "Connected",
  endpoint: "https://api.openai.com/v1/responses",
  lastConnectionTest: "2026-12-17T15:02:00",
  selectedModel: "GPT-6",
  fallbackModel: "GPT-5.6",
  maxOutputTokens: 2048,
  temperature: 0.3,
  streamingEnabled: true,
  requestTimeoutMs: 15000,
  maskedApiKey: "sk-proj-nx94Km••••••••••••••••••••8a2F",
};

export const INITIAL_CONFIG_HISTORY = [
  {
    id: "cfg-1",
    change: "Switched primary model to GPT-6",
    actor: "Alex Morgan",
    timestamp: "2026-12-17T12:15:00",
  },
  {
    id: "cfg-2",
    change: "Enabled streaming responses",
    actor: "Alex Morgan",
    timestamp: "2026-12-16T18:40:00",
  },
  {
    id: "cfg-3",
    change: "Set fallback model to GPT-5.6",
    actor: "Sarah Lin",
    timestamp: "2026-12-14T09:30:00",
  },
];

export const RECENT_API_ERRORS = [
  {
    id: "api-err-1",
    status: 504,
    code: "GATEWAY_TIMEOUT",
    message: "Simulated upstream response exceeded 15,000ms",
    timestamp: "2026-12-17T14:15:09",
  },
  {
    id: "api-err-2",
    status: 429,
    code: "RATE_LIMIT",
    message: "Simulated burst limit reached on GPT-5.6",
    timestamp: "2026-12-17T11:08:22",
  },
];
