export const DEFAULT_SECURITY_CONFIG = {
  rateLimiting: {
    enabled: true,
    requestsPerMinUser: 30,
    requestsPerMinIp: 60,
    maxConcurrentRequests: 15,
  },
  requestLimits: {
    maxMessageLength: 2000,
    maxRequestTimeoutMs: 15000,
    maxConversationHistory: 20,
  },
  tokenLimits: {
    maxOutputTokens: 2048,
    maxContextSize: 32000,
  },
  authentication: {
    requireAuthForOrderTools: true,
    allowGuestBrowsing: true,
  },
  abuseProtection: {
    profanityFilter: true,
    promptInjectionGuard: true,
    autoBlockAbusiveIp: true,
  },
  usageAlerts: {
    dailyUsageWarningPct: 80,
    monthlyBudgetWarningPct: 85,
    failedRequestThreshold: 50,
  },
};

export const INITIAL_ADMINS = [
  {
    id: "adm-1",
    name: "Alex Morgan",
    email: "alex.morgan@nexbot.io",
    role: "Owner",
    status: "Active",
  },
  {
    id: "adm-2",
    name: "Sarah Lin",
    email: "sarah.lin@nexbot.io",
    role: "Admin",
    status: "Active",
  },
  {
    id: "adm-3",
    name: "David Park",
    email: "david.park@nexbot.io",
    role: "Analyst",
    status: "Active",
  },
  {
    id: "adm-4",
    name: "Maya Patel",
    email: "maya.patel@nexbot.io",
    role: "Support",
    status: "Inactive",
  },
];
