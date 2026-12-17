import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export default function StatCard({
  label,
  value,
  change,
  trend = "up",
  comparison,
  icon: Icon,
}) {
  const isPositive = trend === "up";

  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[12px] font-medium text-muted-foreground">
            {label}
          </span>
          {Icon && <Icon className="h-3.5 w-3.5 text-muted-foreground" />}
        </div>

        <div className="mt-2 flex items-baseline justify-between gap-2">
          <span className="text-[22px] font-semibold tracking-tight text-foreground leading-none">
            {value}
          </span>
          {change && (
            <span
              className={cn(
                "text-[11px] font-medium",
                isPositive ? "text-[#16A34A]" : "text-[#DC2626]",
              )}
            >
              {change}
            </span>
          )}
        </div>

        {comparison && (
          <p className="mt-1.5 text-[11px] text-muted-foreground">
            {comparison}
          </p>
        )}
      </CardContent>
    </Card>
  );
}
