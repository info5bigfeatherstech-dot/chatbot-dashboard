import {
  Activity,
  ArrowRight,
  Clock,
  MessageSquare,
  Users,
  Zap,
} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ConversationChart from "@/components/charts/ConversationChart";
import UsageChart from "@/components/charts/UsageChart";
import DateRangePicker from "@/components/common/DateRangePicker";
import StatCard from "@/components/common/StatCard";
import StatusBadge from "@/components/common/StatusBadge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { INITIAL_CONVERSATIONS } from "@/data/conversationsData";
import {
  DASHBOARD_BY_RANGE,
  DATE_RANGES,
  RECENT_ERRORS,
} from "@/data/dashboardData";
import { INITIAL_MODEL_CONFIG } from "@/data/modelsData";
import { formatDateTime } from "@/utils/formatters";

const KPI_ICONS = {
  conversations: MessageSquare,
  activeUsers: Users,
  apiRequests: Zap,
  avgResponseTime: Clock,
};

const CORE_KPI_IDS = [
  "conversations",
  "activeUsers",
  "apiRequests",
  "avgResponseTime",
];

export default function Dashboard() {
  const [dateRange, setDateRange] = useState("7d");
  const navigate = useNavigate();
  const current = DASHBOARD_BY_RANGE[dateRange];
  const coreKpis = current.kpis.filter((k) => CORE_KPI_IDS.includes(k.id));

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-[20px] font-semibold tracking-tight text-foreground">
            Dashboard
          </h1>
          <p className="mt-0.5 text-[13px] text-muted-foreground">
            Overview of chatbot conversations, API usage, and system health.
          </p>
        </div>
        <DateRangePicker
          value={dateRange}
          onChange={setDateRange}
          options={DATE_RANGES}
        />
      </div>

      {/* 4 Core KPIs */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {coreKpis.map((kpi) => (
          <StatCard
            key={kpi.id}
            label={kpi.label}
            value={kpi.value}
            change={kpi.change}
            trend={kpi.trend}
            comparison={kpi.comparison}
            icon={KPI_ICONS[kpi.id] || Activity}
          />
        ))}
      </div>

      {/* 2 Primary Charts */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Conversation Activity</CardTitle>
            <CardDescription>
              Conversations and messages over the selected period
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ConversationChart data={current.conversationActivity} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>API Usage</CardTitle>
            <CardDescription>Simulated OpenAI request volume</CardDescription>
          </CardHeader>
          <CardContent>
            <UsageChart
              data={current.apiUsage}
              dataKey="requests"
              name="API Requests"
            />
          </CardContent>
        </Card>
      </div>

      {/* Recent Conversations & Compact System Status */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2 overflow-hidden">
          <CardHeader className="flex-row items-center justify-between space-y-0 border-b border-border py-3.5">
            <CardTitle>Recent Conversations</CardTitle>
            <Button
              variant="link"
              size="sm"
              onClick={() => navigate("/conversations")}
              className="h-auto p-0"
            >
              View all <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </CardHeader>
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead>ID</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Last Message</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {INITIAL_CONVERSATIONS.slice(0, 5).map((conv) => (
                <TableRow
                  key={conv.id}
                  onClick={() => navigate(`/conversations/${conv.id}`)}
                  className="cursor-pointer"
                >
                  <TableCell className="font-mono text-[12px] text-primary">
                    {conv.id}
                  </TableCell>
                  <TableCell className="font-medium">
                    {conv.customerName}
                  </TableCell>
                  <TableCell className="max-w-[260px] truncate text-muted-foreground">
                    {conv.lastMessage}
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={conv.status} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>

        <Card>
          <CardHeader className="flex-row items-center justify-between space-y-0 pb-3">
            <CardTitle>System & API Status</CardTitle>
            <StatusBadge status={INITIAL_MODEL_CONFIG.connectionStatus} />
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2 text-[12px]">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Active Model</span>
                <span className="font-medium">
                  {INITIAL_MODEL_CONFIG.selectedModel}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Fallback Model</span>
                <span>{INITIAL_MODEL_CONFIG.fallbackModel}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Active AI Tools</span>
                <span>6 of 7 enabled</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Last Health Check</span>
                <span>
                  {formatDateTime(INITIAL_MODEL_CONFIG.lastConnectionTest)}
                </span>
              </div>
            </div>

            <Separator />

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[12px] font-medium">Recent Errors</span>
                <Button
                  variant="link"
                  size="sm"
                  onClick={() => navigate("/performance-logs")}
                  className="h-auto p-0 text-[11px]"
                >
                  Logs
                </Button>
              </div>
              {RECENT_ERRORS.slice(0, 2).map((err) => (
                <div
                  key={err.id}
                  className="rounded-md border border-border bg-muted px-3 py-2 text-[12px]"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-medium text-destructive">
                      {err.code}
                    </span>
                    <span className="text-[11px] text-muted-foreground">
                      {err.time}
                    </span>
                  </div>
                  <p className="mt-0.5 truncate text-muted-foreground">
                    {err.message}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
