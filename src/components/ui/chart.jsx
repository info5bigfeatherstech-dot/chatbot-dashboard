import * as React from 'react';
import { ResponsiveContainer, Tooltip } from 'recharts';
import { cn } from '@/lib/utils';

const ChartContainer = React.forwardRef(({ className, children, style, ...props }, ref) => (
  <div ref={ref} className={cn('w-full', className)} style={style} {...props}>
    <ResponsiveContainer width="100%" height="100%">
      {children}
    </ResponsiveContainer>
  </div>
));
ChartContainer.displayName = 'ChartContainer';

function ChartTooltipContent({ active, payload, label, formatter }) {
  if (!active || !payload?.length) return null;

  return (
    <div className="rounded-lg border border-border bg-card px-3 py-2 text-[12px] shadow-md">
      {label !== undefined && <p className="mb-1 font-medium text-foreground">{label}</p>}
      <div className="space-y-1">
        {payload.map((entry, idx) => (
          <div key={idx} className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: entry.color || entry.payload?.color || '#635BFF' }}
              />
              <span>{entry.name}</span>
            </div>
            <span className="font-mono font-medium text-foreground">
              {formatter ? formatter(entry.value, entry.name) : entry.value?.toLocaleString?.() ?? entry.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

const ChartTooltip = (props) => <Tooltip content={<ChartTooltipContent {...props} />} {...props} />;

export { ChartContainer, ChartTooltip, ChartTooltipContent };
