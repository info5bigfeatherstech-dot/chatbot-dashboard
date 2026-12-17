import { toast } from "sonner";
import { create } from "zustand";

export const useDashboardStore = create((set) => ({
  sidebarCollapsed: false,
  mobileSidebarOpen: false,
  globalSearchOpen: false,

  toggleSidebar: () =>
    set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
  setMobileSidebarOpen: (open) => set({ mobileSidebarOpen: open }),
  setGlobalSearchOpen: (open) => set({ globalSearchOpen: open }),

  addToast: ({ title, description = "", type = "success" }) => {
    const fn = toast[type] || toast;
    fn(title, description ? { description } : undefined);
  },
}));
