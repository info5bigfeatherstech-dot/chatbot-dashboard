import { CartesianGrid, Legend, Line, LineChart, XAxis, YAxis } from "recharts";
import { ChartContainer, ChartTooltip } from "@/components/ui/chart";

export default function ConversationChart({ data }) {
  return (
    <ChartContainer className="h-[280px]">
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
          dataKey="label"
          tick={{ fill: "#64748B", fontSize: 12 }}
          axisLine={{ stroke: "#E5E7EB" }}
          tickLine={false}
        />
        <YAxis
          tick={{ fill: "#64748B", fontSize: 12 }}
          axisLine={false}
          tickLine={false}
        />
        <ChartTooltip />
        <Legend wrapperStyle={{ fontSize: "12px" }} />
        <Line
          type="monotone"
          dataKey="conversations"
          name="Conversations"
          stroke="#635BFF"
          strokeWidth={2}
          dot={{ r: 3, fill: "#635BFF" }}
          activeDot={{ r: 5 }}
        />
        <Line
          type="monotone"
          dataKey="messages"
          name="Messages"
          stroke="#16A34A"
          strokeWidth={2}
          dot={{ r: 3, fill: "#16A34A" }}
        />
      </LineChart>
    </ChartContainer>
  );
}
