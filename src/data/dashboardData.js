export const DATE_RANGES = [
  { value: 'today', label: 'Today' },
  { value: '7d', label: 'Last 7 Days' },
  { value: '30d', label: 'Last 30 Days' },
  { value: '90d', label: 'Last 90 Days' },
];

export const DASHBOARD_BY_RANGE = {
  today: {
    kpis: [
      { id: 'conversations', label: 'Total Conversations', value: '1,284', change: '+12.4%', trend: 'up', comparison: 'vs. 1,142 yesterday' },
      { id: 'messages', label: 'Total Messages', value: '8,940', change: '+9.8%', trend: 'up', comparison: 'vs. 8,142 yesterday' },
      { id: 'activeUsers', label: 'Active Users', value: '892', change: '+6.2%', trend: 'up', comparison: 'vs. 840 yesterday' },
      { id: 'apiRequests', label: 'API Requests Today', value: '14,210', change: '+14.1%', trend: 'up', comparison: 'vs. 12,453 yesterday' },
      { id: 'avgResponseTime', label: 'Average Response Time', value: '640ms', change: '-8.5%', trend: 'up', comparison: 'vs. 700ms yesterday' },
      { id: 'failedRequests', label: 'Failed Requests', value: '28', change: '-15.2%', trend: 'up', comparison: 'vs. 33 yesterday' },
    ],
    conversationActivity: [
      { label: '00:00', conversations: 42, messages: 260 },
      { label: '04:00', conversations: 28, messages: 175 },
      { label: '08:00', conversations: 145, messages: 980 },
      { label: '12:00', conversations: 310, messages: 2150 },
      { label: '16:00', conversations: 420, messages: 2940 },
      { label: '20:00', conversations: 339, messages: 2435 },
    ],
    apiUsage: [
      { label: '00:00', requests: 520, tokens: 185000 },
      { label: '04:00', requests: 340, tokens: 120000 },
      { label: '08:00', requests: 1890, tokens: 690000 },
      { label: '12:00', requests: 3420, tokens: 1290000 },
      { label: '16:00', requests: 4480, tokens: 1680000 },
      { label: '20:00', requests: 3560, tokens: 1340000 },
    ],
    requestStatus: [
      { name: 'Success', value: 14182, color: '#16A34A' },
      { name: 'Rate Limited', value: 19, color: '#D97706' },
      { name: 'Failed', value: 9, color: '#DC2626' },
    ],
    topTools: [
      { name: 'searchProducts', calls: 4820 },
      { name: 'getProductDetails', calls: 3190 },
      { name: 'checkProductStock', calls: 2140 },
      { name: 'getOrderStatus', calls: 1680 },
      { name: 'compareProducts', calls: 980 },
    ],
  },
  '7d': {
    kpis: [
      { id: 'conversations', label: 'Total Conversations', value: '8,742', change: '+14.2%', trend: 'up', comparison: 'vs. 7,655 prev 7d' },
      { id: 'messages', label: 'Total Messages', value: '61,320', change: '+11.5%', trend: 'up', comparison: 'vs. 54,995 prev 7d' },
      { id: 'activeUsers', label: 'Active Users', value: '4,918', change: '+8.7%', trend: 'up', comparison: 'vs. 4,524 prev 7d' },
      { id: 'apiRequests', label: 'API Requests Today', value: '14,210', change: '+14.1%', trend: 'up', comparison: '94,850 total this week' },
      { id: 'avgResponseTime', label: 'Average Response Time', value: '675ms', change: '-6.3%', trend: 'up', comparison: 'vs. 720ms prev 7d' },
      { id: 'failedRequests', label: 'Failed Requests', value: '194', change: '+3.1%', trend: 'down', comparison: 'vs. 188 prev 7d' },
    ],
    conversationActivity: [
      { label: 'Mon', conversations: 1120, messages: 7840 },
      { label: 'Tue', conversations: 1245, messages: 8690 },
      { label: 'Wed', conversations: 1310, messages: 9210 },
      { label: 'Thu', conversations: 1190, messages: 8340 },
      { label: 'Fri', conversations: 1420, messages: 9950 },
      { label: 'Sat', conversations: 1173, messages: 8350 },
      { label: 'Sun', conversations: 1284, messages: 8940 },
    ],
    apiUsage: [
      { label: 'Mon', requests: 12100, tokens: 4520000 },
      { label: 'Tue', requests: 13400, tokens: 5010000 },
      { label: 'Wed', requests: 14100, tokens: 5290000 },
      { label: 'Thu', requests: 12800, tokens: 4780000 },
      { label: 'Fri', requests: 15300, tokens: 5820000 },
      { label: 'Sat', requests: 12940, tokens: 4860000 },
      { label: 'Sun', requests: 14210, tokens: 5305000 },
    ],
    requestStatus: [
      { name: 'Success', value: 94656, color: '#16A34A' },
      { name: 'Rate Limited', value: 128, color: '#D97706' },
      { name: 'Failed', value: 66, color: '#DC2626' },
    ],
    topTools: [
      { name: 'searchProducts', calls: 31450 },
      { name: 'getProductDetails', calls: 21800 },
      { name: 'checkProductStock', calls: 15240 },
      { name: 'getOrderStatus', calls: 11920 },
      { name: 'compareProducts', calls: 6840 },
    ],
  },
  '30d': {
    kpis: [
      { id: 'conversations', label: 'Total Conversations', value: '36,410', change: '+18.6%', trend: 'up', comparison: 'vs. 30,699 prev 30d' },
      { id: 'messages', label: 'Total Messages', value: '254,870', change: '+16.4%', trend: 'up', comparison: 'vs. 218,960 prev 30d' },
      { id: 'activeUsers', label: 'Active Users', value: '18,240', change: '+12.1%', trend: 'up', comparison: 'vs. 16,271 prev 30d' },
      { id: 'apiRequests', label: 'API Requests Today', value: '14,210', change: '+14.1%', trend: 'up', comparison: '392,400 total in 30d' },
      { id: 'avgResponseTime', label: 'Average Response Time', value: '690ms', change: '-5.4%', trend: 'up', comparison: 'vs. 730ms prev 30d' },
      { id: 'failedRequests', label: 'Failed Requests', value: '742', change: '-9.8%', trend: 'up', comparison: 'vs. 823 prev 30d' },
    ],
    conversationActivity: [
      { label: 'Wk 1', conversations: 8120, messages: 56840 },
      { label: 'Wk 2', conversations: 8940, messages: 62580 },
      { label: 'Wk 3', conversations: 9410, messages: 65870 },
      { label: 'Wk 4', conversations: 9940, messages: 69580 },
    ],
    apiUsage: [
      { label: 'Wk 1', requests: 87400, tokens: 32600000 },
      { label: 'Wk 2', requests: 96200, tokens: 35900000 },
      { label: 'Wk 3', requests: 101800, tokens: 38100000 },
      { label: 'Wk 4', requests: 107000, tokens: 40100000 },
    ],
    requestStatus: [
      { name: 'Success', value: 391658, color: '#16A34A' },
      { name: 'Rate Limited', value: 512, color: '#D97706' },
      { name: 'Failed', value: 230, color: '#DC2626' },
    ],
    topTools: [
      { name: 'searchProducts', calls: 129800 },
      { name: 'getProductDetails', calls: 89400 },
      { name: 'checkProductStock', calls: 63200 },
      { name: 'getOrderStatus', calls: 48900 },
      { name: 'compareProducts', calls: 27400 },
    ],
  },
  '90d': {
    kpis: [
      { id: 'conversations', label: 'Total Conversations', value: '104,920', change: '+24.3%', trend: 'up', comparison: 'vs. 84,408 prev 90d' },
      { id: 'messages', label: 'Total Messages', value: '734,440', change: '+21.9%', trend: 'up', comparison: 'vs. 602,493 prev 90d' },
      { id: 'activeUsers', label: 'Active Users', value: '46,810', change: '+19.4%', trend: 'up', comparison: 'vs. 39,204 prev 90d' },
      { id: 'apiRequests', label: 'API Requests Today', value: '14,210', change: '+14.1%', trend: 'up', comparison: '1.14M total in 90d' },
      { id: 'avgResponseTime', label: 'Average Response Time', value: '705ms', change: '-7.2%', trend: 'up', comparison: 'vs. 760ms prev 90d' },
      { id: 'failedRequests', label: 'Failed Requests', value: '2,104', change: '-14.0%', trend: 'up', comparison: 'vs. 2,446 prev 90d' },
    ],
    conversationActivity: [
      { label: 'Oct', conversations: 31200, messages: 218400 },
      { label: 'Nov', conversations: 37310, messages: 261170 },
      { label: 'Dec', conversations: 36410, messages: 254870 },
    ],
    apiUsage: [
      { label: 'Oct', requests: 342000, tokens: 128000000 },
      { label: 'Nov', requests: 405600, tokens: 152000000 },
      { label: 'Dec', requests: 392400, tokens: 146700000 },
    ],
    requestStatus: [
      { name: 'Success', value: 1137896, color: '#16A34A' },
      { name: 'Rate Limited', value: 1420, color: '#D97706' },
      { name: 'Failed', value: 684, color: '#DC2626' },
    ],
    topTools: [
      { name: 'searchProducts', calls: 378400 },
      { name: 'getProductDetails', calls: 261200 },
      { name: 'checkProductStock', calls: 184500 },
      { name: 'getOrderStatus', calls: 142800 },
      { name: 'compareProducts', calls: 79200 },
    ],
  },
};

export const RECENT_SYSTEM_ACTIVITY = [
  { id: 'act-1', title: 'Model configuration updated', detail: 'Active model set to GPT-6 with 2,048 max output tokens', time: '12 mins ago', type: 'info' },
  { id: 'act-2', title: 'Rate limit spike mitigated', detail: 'Guest IP 192.168.44.18 throttled after 60 req/min', time: '38 mins ago', type: 'warning' },
  { id: 'act-3', title: 'Tool checkProductStock latency normalized', detail: 'Average execution dropped from 420ms to 145ms', time: '1 hour ago', type: 'success' },
  { id: 'act-4', title: 'API key rotation verified', detail: 'Simulated OpenAI connection test passed (210ms)', time: '3 hours ago', type: 'success' },
];

export const RECENT_ERRORS = [
  { id: 'err-101', code: 'TOOL_TIMEOUT', message: 'getOrderStatus exceeded 5,000ms timeout', model: 'GPT-6', time: '18 mins ago' },
  { id: 'err-102', code: 'RATE_LIMIT_EXCEEDED', message: 'Guest session exceeded 30 requests/min', model: 'GPT-5.6', time: '42 mins ago' },
  { id: 'err-103', code: 'INVALID_ARGS', message: 'compareProducts received empty productIds array', model: 'GPT-6', time: '2 hours ago' },
];
