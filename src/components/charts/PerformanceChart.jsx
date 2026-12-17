import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  XAxis,
  YAxis,
} from "recharts";
import { ChartContainer, ChartTooltip } from "@/components/ui/chart";

export function ResponseTimeChart({ data }) {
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
          dataKey="time"
          tick={{ fill: "#64748B", fontSize: 12 }}
          axisLine={{ stroke: "#E5E7EB" }}
          tickLine={false}
        />
        <YAxis
          tick={{ fill: "#64748B", fontSize: 12 }}
          axisLine={false}
          tickLine={false}
          unit="ms"
        />
        <ChartTooltip />
        <Legend wrapperStyle={{ fontSize: "12px" }} />
        <Line
          type="monotone"
          dataKey="latencyMs"
          name="Total Latency (ms)"
          stroke="#635BFF"
          strokeWidth={2}
        />
        <Line
          type="monotone"
          dataKey="ttftMs"
          name="Time to First Token (ms)"
          stroke="#16A34A"
          strokeWidth={2}
        />
      </LineChart>
    </ChartContainer>
  );
}

export function SimpleBarChart({
  data,
  xKey,
  barKey,
  barName,
  color = "#635BFF",
  height = 260,
}) {
  return (
    <ChartContainer style={{ height }}>
      <BarChart
        data={data}
        margin={{ top: 8, right: 12, left: -12, bottom: 0 }}
      >
        <CartesianGrid
          strokeDasharray="3 3"
          stroke="#E5E7EB"
          vertical={false}
        />
        <XAxis
          dataKey={xKey}
          tick={{ fill: "#64748B", fontSize: 11 }}
          axisLine={{ stroke: "#E5E7EB" }}
          tickLine={false}
        />
        <YAxis
          tick={{ fill: "#64748B", fontSize: 12 }}
          axisLine={false}
          tickLine={false}
        />
        <ChartTooltip />
        <Bar
          dataKey={barKey}
          name={barName}
          fill={color}
          radius={[6, 6, 0, 0]}
          maxBarSize={42}
        />
      </BarChart>
    </ChartContainer>
  );
}
