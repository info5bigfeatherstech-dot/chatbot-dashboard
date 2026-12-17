export const USAGE_CHARTS_DATA = {
  dailyCost: [
    { day: 'Dec 11', cost: 18.4, requests: 11200 },
    { day: 'Dec 12', cost: 21.1, requests: 12800 },
    { day: 'Dec 13', cost: 19.8, requests: 12100 },
    { day: 'Dec 14', cost: 24.6, requests: 14900 },
    { day: 'Dec 15', cost: 22.3, requests: 13500 },
    { day: 'Dec 16', cost: 25.9, requests: 15400 },
    { day: 'Dec 17', cost: 23.8, requests: 14210 },
  ],
  tokenConsumption: [
    { day: 'Dec 11', inputTokens: 3100000, outputTokens: 1120000 },
    { day: 'Dec 12', inputTokens: 3480000, outputTokens: 1290000 },
    { day: 'Dec 13', inputTokens: 3250000, outputTokens: 1180000 },
    { day: 'Dec 14', inputTokens: 3980000, outputTokens: 1490000 },
    { day: 'Dec 15', inputTokens: 3620000, outputTokens: 1340000 },
    { day: 'Dec 16', inputTokens: 4210000, outputTokens: 1560000 },
    { day: 'Dec 17', inputTokens: 3890000, outputTokens: 1415000 },
  ],
  usageByModel: [
    { name: 'GPT-6', value: 64, color: '#635BFF' },
    { name: 'GPT-5.6', value: 26, color: '#16A34A' },
    { name: 'GPT-5.5', value: 10, color: '#D97706' },
  ],
};

export const INITIAL_USAGE_RECORDS = [
  { id: 'usg-1', timestamp: '2026-12-17T15:14:22', conversationId: 'conv-8941', model: 'GPT-6', inputTokens: 980, outputTokens: 440, totalTokens: 1420, cost: 0.0185, status: 'Success' },
  { id: 'usg-2', timestamp: '2026-12-17T14:55:10', conversationId: 'conv-8940', model: 'GPT-6', inputTokens: 690, outputTokens: 290, totalTokens: 980, cost: 0.0124, status: 'Success' },
  { id: 'usg-3', timestamp: '2026-12-17T14:38:44', conversationId: 'conv-8939', model: 'GPT-5.6', inputTokens: 1120, outputTokens: 520, totalTokens: 1640, cost: 0.0112, status: 'Success' },
  { id: 'usg-4', timestamp: '2026-12-17T14:16:05', conversationId: 'conv-8938', model: 'GPT-6', inputTokens: 420, outputTokens: 120, totalTokens: 540, cost: 0.0062, status: 'Failed' },
  { id: 'usg-5', timestamp: '2026-12-17T13:48:19', conversationId: 'conv-8937', model: 'GPT-5.5', inputTokens: 610, outputTokens: 280, totalTokens: 890, cost: 0.0038, status: 'Success' },
  { id: 'usg-6', timestamp: '2026-12-17T13:13:05', conversationId: 'conv-8936', model: 'GPT-6', inputTokens: 430, outputTokens: 180, totalTokens: 610, cost: 0.0079, status: 'Success' },
  { id: 'usg-7', timestamp: '2026-12-17T12:26:40', conversationId: 'conv-8935', model: 'GPT-6', inputTokens: 1050, outputTokens: 460, totalTokens: 1510, cost: 0.0196, status: 'Success' },
  { id: 'usg-8', timestamp: '2026-12-17T11:44:12', conversationId: 'conv-8934', model: 'GPT-5.6', inputTokens: 760, outputTokens: 360, totalTokens: 1120, cost: 0.0077, status: 'Success' },
];

export const INITIAL_BUDGET = {
  monthlyBudget: 850.0,
  consumed: 412.65,
  warningThresholdPct: 80,
};
