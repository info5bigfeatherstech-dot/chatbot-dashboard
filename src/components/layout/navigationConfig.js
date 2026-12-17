import {
  Activity,
  BarChart3,
  Bot,
  Cpu,
  Languages,
  LayoutDashboard,
  MessageSquare,
  Settings,
  Shield,
  Users,
  Wrench,
} from 'lucide-react';

export const NAV_GROUPS = [
  {
    title: 'OVERVIEW',
    items: [
      { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    ],
  },
  {
    title: 'CHATBOT MANAGEMENT',
    items: [
      { name: 'Conversations', path: '/conversations', icon: MessageSquare },
      { name: 'Customers', path: '/customers', icon: Users },
      { name: 'AI Tools', path: '/ai-tools', icon: Wrench },
    ],
  },
  {
    title: 'API MANAGEMENT',
    items: [
      { name: 'Models & API', path: '/models-api', icon: Cpu },
      { name: 'Usage & Costs', path: '/usage-costs', icon: BarChart3 },
      { name: 'Performance & Logs', path: '/performance-logs', icon: Activity },
    ],
  },
  {
    title: 'CONFIGURATION',
    items: [
      { name: 'Security & Limits', path: '/security-limits', icon: Shield },
      { name: 'Language & Localization', path: '/languages', icon: Languages },
      { name: 'Settings', path: '/settings', icon: Settings },
    ],
  },
];

export const ALL_NAV_ITEMS = NAV_GROUPS.flatMap((g) => g.items);
export const BRAND_ICON = Bot;
