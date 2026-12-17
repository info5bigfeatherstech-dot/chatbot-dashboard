import {
  Bell,
  HelpCircle,
  Menu,
  Search,
  Settings,
  Shield,
  User,
} from "lucide-react";
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Separator } from "@/components/ui/separator";
import { useDashboardStore } from "@/store/useDashboardStore";
import { ALL_NAV_ITEMS } from "./navigationConfig";

const MOCK_NOTIFICATIONS = [
  {
    id: "n1",
    title: "Tool timeout alert",
    desc: "getOrderStatus exceeded 5,000ms in conv-8938",
    time: "18m ago",
    unread: true,
  },
  {
    id: "n2",
    title: "Rate limit triggered",
    desc: "Guest IP throttled at 60 req/min",
    time: "42m ago",
    unread: true,
  },
  {
    id: "n3",
    title: "Budget threshold note",
    desc: "Monthly simulated usage is at 48.5%",
    time: "3h ago",
    unread: false,
  },
];

export default function Header() {
  const location = useLocation();
  const navigate = useNavigate();
  const setMobileSidebarOpen = useDashboardStore((s) => s.setMobileSidebarOpen);
  const globalSearchOpen = useDashboardStore((s) => s.globalSearchOpen);
  const setGlobalSearchOpen = useDashboardStore((s) => s.setGlobalSearchOpen);
  const addToast = useDashboardStore((s) => s.addToast);

  const [helpOpen, setHelpOpen] = useState(false);
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);

  const currentNav =
    ALL_NAV_ITEMS.find((item) => location.pathname.startsWith(item.path)) ||
    ALL_NAV_ITEMS[0];
  const unreadCount = notifications.filter((n) => n.unread).length;

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
    addToast({ title: "Notifications marked as read", type: "info" });
  };

  return (
    <>
      <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-border bg-card px-4 sm:px-6">
        <div className="flex items-center gap-3 min-w-0">
          <Button
            variant="outline"
            size="icon"
            onClick={() => setMobileSidebarOpen(true)}
            aria-label="Open navigation"
            className="lg:hidden"
          >
            <Menu className="h-4 w-4" />
          </Button>

          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <span>Nexbot</span>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{currentNav.name}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>

        <div className="flex items-center gap-2">
          {/* Global Command Search */}
          <Button
            variant="outline"
            onClick={() => setGlobalSearchOpen(true)}
            className="h-9 bg-muted/60 px-3 text-muted-foreground hover:text-foreground"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Quick jump...</span>
            <kbd className="hidden rounded border border-border bg-card px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground md:inline">
              /
            </kbd>
          </Button>

          {/* Notifications Popover */}
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                aria-label="Notifications"
                className="relative"
              >
                <Bell className="h-4 w-4 text-muted-foreground" />
                {unreadCount > 0 && (
                  <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-destructive" />
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80">
              <div className="flex items-center justify-between px-4 py-3">
                <span className="text-[13px] font-semibold text-foreground">
                  Notifications
                </span>
                <button
                  type="button"
                  onClick={markAllRead}
                  className="text-[11px] font-medium text-primary hover:underline cursor-pointer"
                >
                  Mark all read
                </button>
              </div>
              <Separator />
              <div className="divide-y divide-border max-h-72 overflow-y-auto">
                {notifications.map((n) => (
                  <div key={n.id} className="px-4 py-3 hover:bg-muted/60">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[12px] font-medium text-foreground">
                        {n.title}
                      </p>
                      {n.unread && (
                        <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                      )}
                    </div>
                    <p className="mt-0.5 text-[12px] text-muted-foreground">
                      {n.desc}
                    </p>
                    <p className="mt-1 text-[11px] text-[#94A3B8]">{n.time}</p>
                  </div>
                ))}
              </div>
            </PopoverContent>
          </Popover>

          {/* Help Dialog Trigger */}
          <Button
            variant="outline"
            size="icon"
            onClick={() => setHelpOpen(true)}
            aria-label="Help"
          >
            <HelpCircle className="h-4 w-4 text-muted-foreground" />
          </Button>

          {/* Profile Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="h-9 gap-2 px-2">
                <Avatar className="h-6 w-6">
                  <AvatarFallback>AM</AvatarFallback>
                </Avatar>
                <span className="hidden text-[13px] font-medium md:inline">
                  Alex Morgan
                </span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>
                <p className="text-[13px] font-medium">Alex Morgan</p>
                <p className="text-[11px] font-normal text-muted-foreground">
                  alex.morgan@nexbot.io
                </p>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => navigate("/settings")}>
                <Settings className="h-4 w-4 text-muted-foreground" />
                Workspace Settings
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => navigate("/security-limits")}>
                <Shield className="h-4 w-4 text-muted-foreground" />
                Security & Limits
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={() =>
                  addToast({
                    title: "Prototype Mode",
                    description: "Session is running locally with dummy data.",
                    type: "info",
                  })
                }
              >
                <User className="h-4 w-4 text-muted-foreground" />
                Account Status: Local
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>

      {/* Command Palette Quick Jump */}
      <CommandDialog open={globalSearchOpen} onOpenChange={setGlobalSearchOpen}>
        <CommandInput placeholder="Type a page name (e.g. Conversations, AI Tools, Usage)..." />
        <CommandList>
          <CommandEmpty>No matching sections found.</CommandEmpty>
          <CommandGroup heading="Navigation">
            {ALL_NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <CommandItem
                  key={item.path}
                  value={item.name}
                  onSelect={() => {
                    navigate(item.path);
                    setGlobalSearchOpen(false);
                  }}
                >
                  <Icon className="h-4 w-4 text-primary" />
                  <span className="flex-1">{item.name}</span>
                  <span className="text-[11px] text-muted-foreground">
                    {item.path}
                  </span>
                </CommandItem>
              );
            })}
          </CommandGroup>
        </CommandList>
      </CommandDialog>

      {/* Help Dialog */}
      <Dialog open={helpOpen} onOpenChange={setHelpOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Nexbot Prototype Guide</DialogTitle>
            <DialogDescription>
              Frontend-only ecommerce AI chatbot administration console
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3 text-[13px] leading-relaxed text-muted-foreground">
            <p>
              All analytics, conversations, AI tool schemas, usage estimates,
              and logs in this dashboard are powered by local dummy data.
            </p>
            <div className="rounded-lg border border-border bg-muted p-3 text-foreground">
              <p className="font-medium">Interactive capabilities:</p>
              <ul className="mt-1.5 list-disc pl-4 space-y-1 text-[12px] text-muted-foreground">
                <li>
                  Inspect conversation timelines and simulated tool call
                  payloads
                </li>
                <li>Toggle AI tools, edit timeouts, and copy JSON schemas</li>
                <li>Simulate OpenAI connection tests and API key updates</li>
                <li>
                  Export performance logs to CSV and persist settings in
                  localStorage
                </li>
              </ul>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
