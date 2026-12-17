import {
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  XAxis,
  YAxis,
} from "recharts";
import { ChartContainer, ChartTooltip } from "@/components/ui/chart";

export function DailyCostChart({ data }) {
  return (
    <ChartContainer className="h-[260px]">
      <LineChart
        data={data}
        margin={{ top: 8, right: 12, left: -12, bottom: 0 }}
      >
        <CartesianGrid
          strokeDasharray="3 3"
          stroke="#E5E7EB"
          vertical={false}
        />
        <XAxis
          dataKey="day"
          tick={{ fill: "#64748B", fontSize: 12 }}
          axisLine={{ stroke: "#E5E7EB" }}
          tickLine={false}
        />
        <YAxis
          tick={{ fill: "#64748B", fontSize: 12 }}
          axisLine={false}
          tickLine={false}
          tickFormatter={(v) => `$${v}`}
        />
        <ChartTooltip formatter={(value) => `$${Number(value).toFixed(2)}`} />
        <Line
          type="monotone"
          dataKey="cost"
          name="Estimated Cost"
          stroke="#635BFF"
          strokeWidth={2}
          dot={{ r: 3, fill: "#635BFF" }}
        />
      </LineChart>
    </ChartContainer>
  );
}

export function DonutBreakdownChart({ data, height = 240 }) {
  return (
    <ChartContainer style={{ height }}>
      <PieChart>
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          innerRadius={56}
          outerRadius={82}
          paddingAngle={2}
        >
          {data.map((entry, idx) => (
            <Cell key={`cell-${idx}`} fill={entry.color} />
          ))}
        </Pie>
        <ChartTooltip />
      </PieChart>
    </ChartContainer>
  );
}
