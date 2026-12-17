export const INITIAL_AI_TOOLS = [
  {
    id: "tool-1",
    name: "searchProducts",
    description:
      "Searches the ecommerce product catalog using keywords, category filters, price caps, and sort preferences.",
    category: "Catalog",
    status: "Enabled",
    totalExecutions: 31450,
    failures: 42,
    successRate: 99.87,
    avgExecutionMs: 138,
    timeoutMs: 3000,
    lastExecuted: "2026-12-17T15:10:13",
    parameters: [
      {
        name: "query",
        type: "string",
        required: false,
        description: "Search keywords",
      },
      {
        name: "category",
        type: "string",
        required: false,
        description: "Product category slug",
      },
      {
        name: "maxPrice",
        type: "number",
        required: false,
        description: "Maximum price in USD",
      },
      {
        name: "sortBy",
        type: "string",
        required: false,
        description: "price_asc | price_desc | rating",
      },
    ],
    schema: {
      type: "function",
      function: {
        name: "searchProducts",
        description:
          "Search catalog products by keyword, category, and price range",
        parameters: {
          type: "object",
          properties: {
            query: { type: "string" },
            category: { type: "string" },
            maxPrice: { type: "number" },
            sortBy: {
              type: "string",
              enum: ["price_asc", "price_desc", "rating"],
            },
          },
        },
      },
    },
    recentLogs: [
      {
        id: "exec-1",
        conversationId: "conv-8941",
        status: "Success",
        durationMs: 142,
        timestamp: "2026-12-17T15:10:13",
      },
      {
        id: "exec-2",
        conversationId: "conv-8934",
        status: "Success",
        durationMs: 135,
        timestamp: "2026-12-17T11:40:09",
      },
    ],
  },
  {
    id: "tool-2",
    name: "getProductDetails",
    description:
      "Fetches full product specifications, variants, pricing, and customer rating summary for a given product ID.",
    category: "Catalog",
    status: "Enabled",
    totalExecutions: 21800,
    failures: 19,
    successRate: 99.91,
    avgExecutionMs: 110,
    timeoutMs: 2500,
    lastExecuted: "2026-12-17T12:20:16",
    parameters: [
      {
        name: "productId",
        type: "string",
        required: true,
        description: "Unique product SKU or ID",
      },
    ],
    schema: {
      type: "function",
      function: {
        name: "getProductDetails",
        description: "Retrieve full specifications and pricing for a product",
        parameters: {
          type: "object",
          properties: {
            productId: {
              type: "string",
              description: "SKU or product identifier",
            },
          },
          required: ["productId"],
        },
      },
    },
    recentLogs: [
      {
        id: "exec-3",
        conversationId: "conv-8935",
        status: "Success",
        durationMs: 112,
        timestamp: "2026-12-17T12:20:16",
      },
    ],
  },
  {
    id: "tool-3",
    name: "compareProducts",
    description:
      "Builds a structured side-by-side comparison of 2 to 4 products across key technical attributes.",
    category: "Catalog",
    status: "Enabled",
    totalExecutions: 6840,
    failures: 34,
    successRate: 99.5,
    avgExecutionMs: 205,
    timeoutMs: 4000,
    lastExecuted: "2026-12-17T14:30:19",
    parameters: [
      {
        name: "productIds",
        type: "array<string>",
        required: true,
        description: "List of 2-4 product IDs",
      },
      {
        name: "attributes",
        type: "array<string>",
        required: false,
        description: "Attributes to emphasize",
      },
    ],
    schema: {
      type: "function",
      function: {
        name: "compareProducts",
        description: "Compare multiple products side by side",
        parameters: {
          type: "object",
          properties: {
            productIds: {
              type: "array",
              items: { type: "string" },
              minItems: 2,
              maxItems: 4,
            },
            attributes: { type: "array", items: { type: "string" } },
          },
          required: ["productIds"],
        },
      },
    },
    recentLogs: [
      {
        id: "exec-4",
        conversationId: "conv-8939",
        status: "Success",
        durationMs: 210,
        timestamp: "2026-12-17T14:30:19",
      },
    ],
  },
  {
    id: "tool-4",
    name: "checkProductStock",
    description:
      "Checks real-time warehouse inventory counts and estimated dispatch window for a SKU.",
    category: "Inventory",
    status: "Enabled",
    totalExecutions: 15240,
    failures: 12,
    successRate: 99.92,
    avgExecutionMs: 124,
    timeoutMs: 2500,
    lastExecuted: "2026-12-17T15:12:06",
    parameters: [
      {
        name: "sku",
        type: "string",
        required: true,
        description: "Product SKU",
      },
      {
        name: "warehouse",
        type: "string",
        required: false,
        description: "Optional region code",
      },
    ],
    schema: {
      type: "function",
      function: {
        name: "checkProductStock",
        description: "Check live inventory availability for a SKU",
        parameters: {
          type: "object",
          properties: {
            sku: { type: "string" },
            warehouse: { type: "string" },
          },
          required: ["sku"],
        },
      },
    },
    recentLogs: [
      {
        id: "exec-5",
        conversationId: "conv-8941",
        status: "Success",
        durationMs: 118,
        timestamp: "2026-12-17T15:12:06",
      },
    ],
  },
  {
    id: "tool-5",
    name: "getOrderStatus",
    description:
      "Retrieves fulfillment status, carrier tracking state, and delivery ETA for a customer order.",
    category: "Orders",
    status: "Enabled",
    totalExecutions: 11920,
    failures: 86,
    successRate: 99.28,
    avgExecutionMs: 245,
    timeoutMs: 5000,
    lastExecuted: "2026-12-17T14:52:11",
    parameters: [
      {
        name: "orderId",
        type: "string",
        required: true,
        description: "Order reference number",
      },
    ],
    schema: {
      type: "function",
      function: {
        name: "getOrderStatus",
        description:
          "Look up current fulfillment and shipping status of an order",
        parameters: {
          type: "object",
          properties: {
            orderId: { type: "string" },
          },
          required: ["orderId"],
        },
      },
    },
    recentLogs: [
      {
        id: "exec-6",
        conversationId: "conv-8940",
        status: "Success",
        durationMs: 195,
        timestamp: "2026-12-17T14:52:11",
      },
      {
        id: "exec-7",
        conversationId: "conv-8938",
        status: "Failed",
        durationMs: 5000,
        timestamp: "2026-12-17T14:15:09",
      },
    ],
  },
  {
    id: "tool-6",
    name: "getCategories",
    description:
      "Returns active storefront product categories and optional active item counts.",
    category: "Catalog",
    status: "Enabled",
    totalExecutions: 5410,
    failures: 3,
    successRate: 99.94,
    avgExecutionMs: 78,
    timeoutMs: 2000,
    lastExecuted: "2026-12-17T13:12:02",
    parameters: [
      {
        name: "includeCounts",
        type: "boolean",
        required: false,
        description: "Include product counts per category",
      },
    ],
    schema: {
      type: "function",
      function: {
        name: "getCategories",
        description: "List active storefront product categories",
        parameters: {
          type: "object",
          properties: {
            includeCounts: { type: "boolean" },
          },
        },
      },
    },
    recentLogs: [
      {
        id: "exec-8",
        conversationId: "conv-8936",
        status: "Success",
        durationMs: 74,
        timestamp: "2026-12-17T13:12:02",
      },
    ],
  },
  {
    id: "tool-7",
    name: "getWebsitePolicies",
    description:
      "Fetches store policy summaries for returns, shipping, warranty, and privacy.",
    category: "Support",
    status: "Disabled",
    totalExecutions: 3290,
    failures: 5,
    successRate: 99.85,
    avgExecutionMs: 92,
    timeoutMs: 2000,
    lastExecuted: "2026-12-17T13:45:11",
    parameters: [
      {
        name: "topic",
        type: "string",
        required: true,
        description: "returns | shipping | warranty | privacy",
      },
    ],
    schema: {
      type: "function",
      function: {
        name: "getWebsitePolicies",
        description: "Retrieve official store policy details by topic",
        parameters: {
          type: "object",
          properties: {
            topic: {
              type: "string",
              enum: ["returns", "shipping", "warranty", "privacy"],
            },
          },
          required: ["topic"],
        },
      },
    },
    recentLogs: [
      {
        id: "exec-9",
        conversationId: "conv-8937",
        status: "Success",
        durationMs: 88,
        timestamp: "2026-12-17T13:45:11",
      },
    ],
  },
];
