import { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';
import { useDashboardStore } from '@/store/useDashboardStore';
import Header from './Header';
import MobileSidebar from './MobileSidebar';
import Sidebar from './Sidebar';

export default function MainLayout() {
  const collapsed = useDashboardStore((s) => s.sidebarCollapsed);
  const setGlobalSearchOpen = useDashboardStore((s) => s.setGlobalSearchOpen);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault();
        setGlobalSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setGlobalSearchOpen]);

  return (
    <TooltipProvider>
      <div className="min-h-screen bg-background text-foreground">
        <Sidebar />
        <MobileSidebar />

        <div
          className={cn(
            'flex min-h-screen flex-col transition-all duration-200',
            collapsed ? 'lg:pl-[72px]' : 'lg:pl-[248px]'
          )}
        >
          <Header />
          <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-[1400px]">
              <Outlet />
            </div>
          </main>
        </div>

        <Toaster />
      </div>
    </TooltipProvider>
  );
}
