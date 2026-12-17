import { NavLink } from "react-router-dom";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { useDashboardStore } from "@/store/useDashboardStore";
import { BRAND_ICON, NAV_GROUPS } from "./navigationConfig";

export default function MobileSidebar() {
  const open = useDashboardStore((s) => s.mobileSidebarOpen);
  const setOpen = useDashboardStore((s) => s.setMobileSidebarOpen);
  const BrandIcon = BRAND_ICON;

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent side="left" className="p-0 flex flex-col">
        <SheetHeader className="px-4 py-4">
          <SheetTitle className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <BrandIcon className="h-4.5 w-4.5" />
            </div>
            <div>
              <span className="block text-[15px] font-semibold text-foreground">
                Nexbot
              </span>
              <span className="block text-[11px] font-normal text-muted-foreground">
                Commerce AI
              </span>
            </div>
          </SheetTitle>
        </SheetHeader>

        <ScrollArea className="flex-1 px-3 py-4">
          <nav className="space-y-5">
            {NAV_GROUPS.map((group) => (
              <div key={group.title}>
                <p className="mb-1.5 px-2.5 text-[10px] font-semibold uppercase tracking-wider text-[#94A3B8]">
                  {group.title}
                </p>
                <ul className="space-y-0.5">
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    return (
                      <li key={item.path}>
                        <NavLink
                          to={item.path}
                          onClick={() => setOpen(false)}
                          className={({ isActive }) =>
                            cn(
                              "flex items-center gap-2.5 rounded-md px-2.5 py-2 text-[13px] font-medium transition-colors",
                              isActive
                                ? "bg-secondary text-foreground font-semibold"
                                : "text-muted-foreground hover:bg-muted hover:text-foreground",
                            )
                          }
                        >
                          <Icon className="h-4 w-4 shrink-0" />
                          <span>{item.name}</span>
                        </NavLink>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </nav>
        </ScrollArea>

        <Separator />
        <div className="p-3">
          <div className="flex items-center gap-2.5 rounded-md p-1.5">
            <Avatar className="h-8 w-8">
              <AvatarFallback>AM</AvatarFallback>
            </Avatar>
            <div>
              <p className="text-[13px] font-medium text-foreground">
                Alex Morgan
              </p>
              <p className="text-[11px] text-muted-foreground">
                alex.morgan@nexbot.io
              </p>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
