import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Clock,
  Cpu,
  Eye,
  MessageSquare,
  MoreHorizontal,
  Wrench,
} from "lucide-react";
import { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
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
import { INITIAL_CONVERSATIONS } from "@/data/conversationsData";
import { useDashboardStore } from "@/store/useDashboardStore";
import { filterAndSortItems, paginateItems } from "@/utils/dataHelpers";
import {
  formatDateTime,
  formatDuration,
  formatNumber,
} from "@/utils/formatters";

export default function Conversations() {
  const { conversationId } = useParams();
  const navigate = useNavigate();
  const [conversations] = useState(INITIAL_CONVERSATIONS);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("all");
  const [sortBy, setSortBy] = useState("lastActivity");
  const [sortOrder, setSortOrder] = useState("desc");
  const [page, setPage] = useState(1);
  const addToast = useDashboardStore((s) => s.addToast);

  const selectedConv = useMemo(
    () =>
      conversationId
        ? conversations.find((c) => c.id === conversationId)
        : null,
    [conversationId, conversations],
  );

  const stats = useMemo(() => {
    const total = conversations.length;
    const active = conversations.filter((c) => c.status === "Active").length;
    const completed = conversations.filter(
      (c) => c.status === "Completed",
    ).length;
    const failed = conversations.filter((c) => c.status === "Failed").length;
    return { total, active, completed, failed };
  }, [conversations]);

  const filtered = useMemo(() => {
    let list = filterAndSortItems(conversations, {
      search,
      searchFields: ["id", "customerName", "customerEmail", "lastMessage"],
      filters: { status: statusFilter },
      sortBy,
      sortOrder,
    });

    if (dateFilter === "afternoon") {
      list = list.filter((c) => new Date(c.startedAt).getHours() >= 13);
    } else if (dateFilter === "morning") {
      list = list.filter((c) => new Date(c.startedAt).getHours() < 13);
    }

    return list;
  }, [conversations, search, statusFilter, dateFilter, sortBy, sortOrder]);

  const paginated = useMemo(
    () => paginateItems(filtered, page, 6),
    [filtered, page],
  );

  const handleSort = (key) => {
    if (sortBy === key) {
      setSortOrder((o) => (o === "asc" ? "desc" : "asc"));
    } else {
      setSortBy(key);
      setSortOrder("desc");
    }
  };

  if (conversationId) {
    if (!selectedConv) {
      return (
        <div className="space-y-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate("/conversations")}
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Conversations
          </Button>
          <EmptyState
            title="Conversation not found"
            description={`No conversation found for ID "${conversationId}".`}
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
              onClick={() => navigate("/conversations")}
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back
            </Button>
            <div>
              <h1 className="text-[20px] font-semibold tracking-tight text-foreground font-mono">
                {selectedConv.id}
              </h1>
              <p className="text-[12px] text-muted-foreground">
                {selectedConv.customerName} · {selectedConv.customerEmail}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <StatusBadge status={selectedConv.status} />
            <CopyButton text={selectedConv.id} label="Copy ID" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <StatCard label="Model Used" value={selectedConv.model} icon={Cpu} />
          <StatCard
            label="Total Tokens"
            value={formatNumber(selectedConv.totalTokens)}
          />
          <StatCard
            label="Avg Duration"
            value={formatDuration(selectedConv.avgDurationMs)}
          />
          <StatCard label="Messages" value={selectedConv.messageCount} />
        </div>

        <Card>
          <CardHeader className="flex-row items-center justify-between space-y-0 pb-3">
            <CardTitle>Conversation Timeline</CardTitle>
            <Button
              variant="link"
              size="sm"
              className="h-auto p-0"
              onClick={() => navigate(`/customers/${selectedConv.customerId}`)}
            >
              View Customer ({selectedConv.customerId})
            </Button>
          </CardHeader>
          <CardContent className="space-y-4">
            {selectedConv.messages.map((msg) => {
              const isCustomer = msg.role === "customer";
              return (
                <div
                  key={msg.id}
                  className={`rounded-lg border p-4 ${
                    isCustomer
                      ? "border-border bg-muted"
                      : "border-[#C7D2FE] bg-card"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[12px] font-semibold">
                      {isCustomer
                        ? selectedConv.customerName
                        : "Nexbot Assistant"}
                    </span>
                    <div className="flex items-center gap-3 text-[11px] text-muted-foreground">
                      {!isCustomer && (
                        <>
                          <span>{msg.model}</span>
                          <span>{formatNumber(msg.tokens)} tokens</span>
                          <span>{formatDuration(msg.durationMs)}</span>
                        </>
                      )}
                      <span>{formatDateTime(msg.timestamp)}</span>
                    </div>
                  </div>

                  <p className="mt-2 text-[13px] leading-relaxed">
                    {msg.content}
                  </p>

                  {msg.toolCall && (
                    <div className="mt-3 rounded-md border border-border bg-muted p-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 text-[12px] font-semibold text-primary">
                          <Wrench className="h-3.5 w-3.5" />
                          <span>Tool Call: {msg.toolCall.name}</span>
                          <span className="text-[11px] font-normal text-muted-foreground">
                            ({formatDuration(msg.toolCall.durationMs)})
                          </span>
                        </div>
                        <CopyButton
                          text={JSON.stringify(msg.toolCall, null, 2)}
                          label="Copy JSON"
                        />
                      </div>

                      <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        <div>
                          <span className="block text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                            Arguments
                          </span>
                          <pre className="mt-1 overflow-x-auto rounded border border-border bg-card p-2 font-mono text-[11px]">
                            {JSON.stringify(msg.toolCall.arguments, null, 2)}
                          </pre>
                        </div>
                        <div>
                          <span className="block text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                            Result
                          </span>
                          <pre className="mt-1 overflow-x-auto rounded border border-border bg-card p-2 font-mono text-[11px]">
                            {JSON.stringify(msg.toolCall.result, null, 2)}
                          </pre>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </CardContent>
        </Card>
      </div>
    );
  }

  const columns = [
    {
      key: "id",
      label: "Conversation ID",
      sortable: true,
      render: (row) => (
        <span className="font-mono text-[12px] font-medium text-primary">
          {row.id}
        </span>
      ),
    },
    {
      key: "customerName",
      label: "Customer",
      sortable: true,
      render: (row) => (
        <div>
          <p className="font-medium text-foreground">{row.customerName}</p>
          <p className="text-[11px] text-muted-foreground">
            {row.customerEmail}
          </p>
        </div>
      ),
    },
    {
      key: "lastMessage",
      label: "Last Message",
      render: (row) => (
        <p className="max-w-[260px] truncate text-muted-foreground">
          {row.lastMessage}
        </p>
      ),
    },
    {
      key: "messageCount",
      label: "Messages",
      sortable: true,
      render: (row) => <span className="font-medium">{row.messageCount}</span>,
    },
    {
      key: "startedAt",
      label: "Started At",
      sortable: true,
      render: (row) => (
        <span className="text-muted-foreground">
          {formatDateTime(row.startedAt)}
        </span>
      ),
    },
    {
      key: "lastActivity",
      label: "Last Activity",
      sortable: true,
      render: (row) => (
        <span className="text-muted-foreground">
          {formatDateTime(row.lastActivity)}
        </span>
      ),
    },
    {
      key: "status",
      label: "Status",
      sortable: true,
      render: (row) => <StatusBadge status={row.status} />,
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
              onClick={() => navigate(`/conversations/${row.id}`)}
            >
              <Eye className="h-3.5 w-3.5 text-muted-foreground" />
              Inspect Conversation
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => {
                navigator.clipboard?.writeText(row.id);
                addToast({
                  title: "Copied Conversation ID",
                  description: row.id,
                  type: "success",
                });
              }}
            >
              Copy ID
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-[20px] font-semibold tracking-tight text-foreground">
          Conversations
        </h1>
        <p className="mt-0.5 text-[13px] text-muted-foreground">
          Inspect customer chat timelines, AI responses, and backend tool calls.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Total" value={stats.total} icon={MessageSquare} />
        <StatCard label="Active" value={stats.active} icon={Clock} />
        <StatCard
          label="Completed"
          value={stats.completed}
          icon={CheckCircle2}
        />
        <StatCard label="Failed" value={stats.failed} icon={AlertCircle} />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SearchInput
          value={search}
          onChange={(v) => {
            setSearch(v);
            setPage(1);
          }}
          placeholder="Search conversation ID or customer..."
          className="w-full sm:max-w-xs"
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
              { value: "Active", label: "Active" },
              { value: "Completed", label: "Completed" },
              { value: "Failed", label: "Failed" },
            ]}
          />
          <FilterDropdown
            label="Time"
            value={dateFilter}
            onChange={(v) => {
              setDateFilter(v);
              setPage(1);
            }}
            options={[
              { value: "all", label: "All Today" },
              { value: "afternoon", label: "Afternoon (13:00+)" },
              { value: "morning", label: "Before 13:00" },
            ]}
          />
        </div>
      </div>

      <DataTable
        columns={columns}
        data={paginated.items}
        onRowClick={(row) => navigate(`/conversations/${row.id}`)}
        sortBy={sortBy}
        sortOrder={sortOrder}
        onSort={handleSort}
        pagination={paginated}
        onPageChange={setPage}
        emptyTitle="No matching conversations"
        emptyDescription="Try clearing your search or status filter."
      />
    </div>
  );
}
