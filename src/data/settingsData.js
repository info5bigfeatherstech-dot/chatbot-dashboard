export const DEFAULT_SETTINGS = {
  general: {
    chatbotName: "Nexbot Commerce Assistant",
    description:
      "AI-powered shopping concierge for product discovery, stock checks, and order tracking.",
    welcomeMessage:
      "Hi there! I am Nexbot. Ask me to find products, compare specs, or track your order.",
    defaultLanguage: "English (US)",
    timezone: "UTC-05:00 (Eastern Time)",
  },
  aiBehavior: {
    systemPrompt:
      "You are Nexbot, a helpful and concise ecommerce shopping assistant. Always verify product availability and pricing using available tools before making claims.",
    responseStyle: "Balanced & Helpful",
    defaultModel: "GPT-6",
    maxResponseLength: 1200,
    streamingEnabled: true,
  },
  chatInterface: {
    primaryColor: "#635BFF",
    chatbotTitle: "Nexbot Support",
    welcomeScreenText: "How can we help you shop today?",
    suggestedQuestions: [
      "Show me the cheapest wireless headphones",
      "Track my recent order",
      "What is your return policy?",
    ],
    typingIndicator: true,
  },
  notifications: {
    apiErrors: true,
    usageLimits: true,
    failedRequests: true,
    systemAlerts: false,
  },
  maintenance: {
    enabled: false,
    message:
      "Nexbot is currently undergoing scheduled maintenance. Please check back in a few minutes.",
  },
};
