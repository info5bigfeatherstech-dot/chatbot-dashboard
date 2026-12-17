import {
  Activity,
  ArrowLeft,
  CheckCircle2,
  Clock,
  Download,
  Eye,
  MoreHorizontal,
  XCircle,
} from "lucide-react";
import { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ResponseTimeChart,
  SimpleBarChart,
} from "@/components/charts/PerformanceChart";
import CopyButton from "@/components/common/CopyButton";
import DataTable from "@/components/common/DataTable";
import EmptyState from "@/components/common/EmptyState";
import FilterDropdown from "@/components/common/FilterDropdown";
import SearchInput from "@/components/common/SearchInput";
import StatCard from "@/components/common/StatCard";
import StatusBadge from "@/components/common/StatusBadge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { INITIAL_LOGS, PERFORMANCE_CHARTS } from "@/data/logsData";
import { useDashboardStore } from "@/store/useDashboardStore";
import { filterAndSortItems, paginateItems } from "@/utils/dataHelpers";
import {
  exportToCsv,
  formatDateTime,
  formatDuration,
  formatNumber,
} from "@/utils/formatters";

export default function PerformanceLogs() {
  const { logId } = useParams();
  const navigate = useNavigate();
  const [logs] = useState(INITIAL_LOGS);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [modelFilter, setModelFilter] = useState("all");
  const [errorTypeFilter, setErrorTypeFilter] = useState("all");
  const [page, setPage] = useState(1);
  const addToast = useDashboardStore((s) => s.addToast);

  const selectedLog = useMemo(
    () => (logId ? logs.find((l) => l.id === logId) : null),
    [logId, logs],
  );

  const filteredLogs = useMemo(
    () =>
      filterAndSortItems(logs, {
        search,
        searchFields: ["id", "conversationId", "errorMessage"],
        filters: {
          status: statusFilter,
          model: modelFilter,
          errorType: errorTypeFilter,
        },
        sortBy: "timestamp",
        sortOrder: "desc",
      }),
    [logs, search, statusFilter, modelFilter, errorTypeFilter],
  );

  const paginated = useMemo(
    () => paginateItems(filteredLogs, page, 6),
    [filteredLogs, page],
  );

  const handleExportCsv = () => {
    exportToCsv("nexbot-performance-logs.csv", filteredLogs, [
      { label: "Timestamp", accessor: "timestamp" },
      { label: "Request ID", accessor: "id" },
      { label: "Conversation ID", accessor: "conversationId" },
      { label: "Request Type", accessor: "requestType" },
      { label: "Model", accessor: "model" },
      { label: "Duration (ms)", accessor: "durationMs" },
      { label: "Status", accessor: "status" },
      { label: "HTTP Status", accessor: "httpStatus" },
      { label: "Error Message", accessor: "errorMessage" },
    ]);
    addToast({
      title: "Logs exported",
      description: `Downloaded ${filteredLogs.length} records as CSV`,
      type: "success",
    });
  };

  if (logId) {
    if (!selectedLog) {
      return (
        <div className="space-y-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate("/performance-logs")}
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Logs
          </Button>
          <EmptyState
            title="Log entry not found"
            description={`No request log found for "${logId}".`}
          />
        </div>
      );
    }

    return (
      <div className="space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate("/performance-logs")}
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back
            </Button>
            <div>
              <h1 className="text-[20px] font-semibold tracking-tight text-foreground font-mono">
                {selectedLog.id}
              </h1>
              <p className="text-[12px] text-muted-foreground">
                {formatDateTime(selectedLog.timestamp)}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <StatusBadge status={selectedLog.status} />
            <CopyButton text={selectedLog.id} label="Copy ID" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <StatCard label="HTTP Status" value={selectedLog.httpStatus} />
          <StatCard
            label="Duration"
            value={formatDuration(selectedLog.durationMs)}
          />
          <StatCard label="Model" value={selectedLog.model} />
          <StatCard
            label="Total Tokens"
            value={formatNumber(selectedLog.tokens.total)}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Request Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-[13px]">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Request Type</span>
                <span className="font-medium">{selectedLog.requestType}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Conversation ID</span>
                <Button
                  variant="link"
                  size="sm"
                  className="h-auto p-0 font-mono text-[12px]"
                  onClick={() =>
                    navigate(`/conversations/${selectedLog.conversationId}`)
                  }
                >
                  {selectedLog.conversationId}
                </Button>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Associated Tool</span>
                <span className="font-mono text-[12px]">
                  {selectedLog.toolExecution}
                </span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Token Breakdown</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-3 gap-3 text-center">
              <div className="rounded-md bg-muted p-3">
                <span className="block text-[11px] text-muted-foreground">
                  Input
                </span>
                <span className="font-semibold">
                  {formatNumber(selectedLog.tokens.input)}
                </span>
              </div>
              <div className="rounded-md bg-muted p-3">
                <span className="block text-[11px] text-muted-foreground">
                  Output
                </span>
                <span className="font-semibold">
                  {formatNumber(selectedLog.tokens.output)}
                </span>
              </div>
              <div className="rounded-md bg-muted p-3">
                <span className="block text-[11px] text-muted-foreground">
                  Total
                </span>
                <span className="font-semibold text-primary">
                  {formatNumber(selectedLog.tokens.total)}
                </span>
              </div>
            </CardContent>
          </Card>
        </div>

        {selectedLog.status === "Failed" && (
          <div className="rounded-lg border border-[#FECACA] bg-[#FEF2F2] p-4">
            <h3 className="text-[13px] font-semibold text-destructive">
              Error Details
            </h3>
            <p className="mt-1 font-mono text-[12px]">
              {selectedLog.errorMessage}
            </p>
          </div>
        )}

        <p className="text-[11px] text-[#94A3B8]">
          Authorization headers, API keys, and sensitive customer PII are
          redacted from logs.
        </p>
      </div>
    );
  }

  const columns = [
    {
      key: "timestamp",
      label: "Timestamp",
      render: (row) => (
        <span className="text-muted-foreground">
          {formatDateTime(row.timestamp)}
        </span>
      ),
    },
    {
      key: "id",
      label: "Request ID",
      render: (row) => (
        <span className="font-mono text-[12px] text-primary">{row.id}</span>
      ),
    },
    {
      key: "conversationId",
      label: "Conversation",
      render: (row) => (
        <span className="font-mono text-[12px]">{row.conversationId}</span>
      ),
    },
    {
      key: "model",
      label: "Model",
      render: (row) => <span className="font-medium">{row.model}</span>,
    },
    {
      key: "durationMs",
      label: "Duration",
      render: (row) => <span>{formatDuration(row.durationMs)}</span>,
    },
    {
      key: "status",
      label: "Status",
      render: (row) => <StatusBadge status={row.status} />,
    },
    {
      key: "errorMessage",
      label: "Error",
      render: (row) => (
        <span className="block max-w-[200px] truncate text-muted-foreground">
          {row.errorMessage}
        </span>
      ),
    },
    {
      key: "actions",
      label: "Actions",
      render: (row) => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" onClick={(e) => e.stopPropagation()}>
            <DropdownMenuItem
              onClick={() => navigate(`/performance-logs/${row.id}`)}
            >
              <Eye className="h-3.5 w-3.5 text-muted-foreground" />
              View Details
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => {
                navigator.clipboard?.writeText(row.id);
                addToast({
                  title: "Copied Request ID",
                  description: row.id,
                  type: "success",
                });
              }}
            >
              Copy Request ID
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-[20px] font-semibold tracking-tight text-foreground">
            Performance & Logs
          </h1>
          <p className="mt-0.5 text-[13px] text-muted-foreground">
            API latency metrics and searchable request logs.
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={handleExportCsv}>
          <Download className="h-3.5 w-3.5" />
          Export CSV
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard
          label="Total Requests"
          value="14,210"
          change="+14.1%"
          trend="up"
          icon={Activity}
        />
        <StatCard
          label="Success Rate"
          value="99.8%"
          change="+0.2%"
          trend="up"
          icon={CheckCircle2}
        />
        <StatCard
          label="Average Latency"
          value="640ms"
          change="-8.5%"
          trend="up"
          icon={Clock}
        />
        <StatCard
          label="Failed Requests"
          value="28"
          change="-15.2%"
          trend="up"
          icon={XCircle}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>API Response Time</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponseTimeChart data={PERFORMANCE_CHARTS.responseTime} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Tool Execution Time (ms)</CardTitle>
          </CardHeader>
          <CardContent>
            <SimpleBarChart
              data={PERFORMANCE_CHARTS.toolExecutionTime}
              xKey="tool"
              barKey="avgMs"
              barName="Avg Duration (ms)"
              color="#16A34A"
              height={260}
            />
          </CardContent>
        </Card>
      </div>

      <div className="space-y-3">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <SearchInput
            value={search}
            onChange={(v) => {
              setSearch(v);
              setPage(1);
            }}
            placeholder="Search request ID or error..."
            className="w-full lg:max-w-xs"
          />
          <div className="flex flex-wrap items-center gap-3">
            <FilterDropdown
              label="Status"
              value={statusFilter}
              onChange={(v) => {
                setStatusFilter(v);
                setPage(1);
              }}
              options={[
                { value: "all", label: "All Statuses" },
                { value: "Success", label: "Success" },
                { value: "Failed", label: "Failed" },
              ]}
            />
            <FilterDropdown
              label="Model"
              value={modelFilter}
              onChange={(v) => {
                setModelFilter(v);
                setPage(1);
              }}
              options={[
                { value: "all", label: "All Models" },
                { value: "GPT-6", label: "GPT-6" },
                { value: "GPT-5.6", label: "GPT-5.6" },
                { value: "GPT-5.5", label: "GPT-5.5" },
              ]}
            />
            <FilterDropdown
              label="Error"
              value={errorTypeFilter}
              onChange={(v) => {
                setErrorTypeFilter(v);
                setPage(1);
              }}
              options={[
                { value: "all", label: "All Types" },
                { value: "None", label: "None" },
                { value: "Timeout", label: "Timeout" },
                { value: "Rate Limit", label: "Rate Limit" },
              ]}
            />
          </div>
        </div>

        <DataTable
          columns={columns}
          data={paginated.items}
          onRowClick={(row) => navigate(`/performance-logs/${row.id}`)}
          pagination={paginated}
          onPageChange={setPage}
        />
      </div>
    </div>
  );
}
