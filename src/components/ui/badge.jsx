import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium transition-colors",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground",
        secondary: "border-border bg-secondary text-secondary-foreground",
        destructive: "border-[#FECACA] bg-[#FEE2E2] text-[#DC2626]",
        success: "border-[#BBF7D0] bg-[#DCFCE7] text-[#16A34A]",
        warning: "border-[#FDE68A] bg-[#FEF3C7] text-[#D97706]",
        indigo: "border-[#C7D2FE] bg-[#EEF2FF] text-[#635BFF]",
        outline: "border-border bg-card text-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

function Badge({ className, variant, ...props }) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
