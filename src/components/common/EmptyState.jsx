import { Inbox } from "lucide-react";

export default function EmptyState({
  icon: Icon = Inbox,
  title = "No results found",
  description = "Try adjusting your search or filter criteria.",
  action,
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#E5E7EB] bg-white px-6 py-12 text-center">
      <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E5E7EB] bg-[#F8FAFC] text-[#64748B]">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="mt-3 text-[14px] font-semibold text-[#111827]">{title}</h3>
      <p className="mt-1 max-w-sm text-[13px] text-[#64748B]">{description}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
