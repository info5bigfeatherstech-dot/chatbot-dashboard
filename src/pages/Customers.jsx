import {
  ArrowLeft,
  Eye,
  Mail,
  MoreHorizontal,
  UserCheck,
  UserPlus,
  Users,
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
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { INITIAL_CUSTOMERS } from "@/data/customersData";
import { useDashboardStore } from "@/store/useDashboardStore";
import { filterAndSortItems, paginateItems } from "@/utils/dataHelpers";
import { formatDateTime, formatNumber } from "@/utils/formatters";

export default function Customers() {
  const { customerId } = useParams();
  const navigate = useNavigate();
  const [customers] = useState(INITIAL_CUSTOMERS);
  const [search, setSearch] = useState("");
  const [userTypeFilter, setUserTypeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortBy, setSortBy] = useState("totalMessages");
  const [sortOrder, setSortOrder] = useState("desc");
  const [page, setPage] = useState(1);
  const addToast = useDashboardStore((s) => s.addToast);

  const selectedCustomer = useMemo(
    () => (customerId ? customers.find((c) => c.id === customerId) : null),
    [customerId, customers],
  );

  const stats = useMemo(() => {
    const total = customers.length;
    const active = customers.filter((c) => c.status === "Active").length;
    const guests = customers.filter((c) => c.userType === "Guest").length;
    const returning = customers.filter((c) => c.totalConversations > 1).length;
    return { total, active, guests, returning };
  }, [customers]);

  const filtered = useMemo(
    () =>
      filterAndSortItems(customers, {
        search,
        searchFields: ["id", "name", "email"],
        filters: { userType: userTypeFilter, status: statusFilter },
        sortBy,
        sortOrder,
      }),
    [customers, search, userTypeFilter, statusFilter, sortBy, sortOrder],
  );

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

  if (customerId) {
    if (!selectedCustomer) {
      return (
        <div className="space-y-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate("/customers")}
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Customers
          </Button>
          <EmptyState
            title="Customer not found"
            description={`No customer record found for ID "${customerId}".`}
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
              onClick={() => navigate("/customers")}
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back
            </Button>
            <div>
              <h1 className="text-[20px] font-semibold tracking-tight text-foreground">
                {selectedCustomer.name}
              </h1>
              <p className="text-[12px] text-muted-foreground">
                Customer ID:{" "}
                <span className="font-mono">{selectedCustomer.id}</span> ·
                Member since {selectedCustomer.joinedAt}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <StatusBadge status={selectedCustomer.userType} />
            <StatusBadge status={selectedCustomer.status} />
            <CopyButton text={selectedCustomer.id} label="Copy ID" />
          </div>
        </div>

        <Card>
          <CardContent className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3.5">
              <Avatar className="h-11 w-11">
                <AvatarFallback>
                  {selectedCustomer.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")
                    .slice(0, 2)
                    .toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="text-[14px] font-semibold">
                  {selectedCustomer.name}
                </p>
                <div className="mt-0.5 flex items-center gap-1.5 text-[12px] text-muted-foreground">
                  <Mail className="h-3.5 w-3.5" />
                  <span>{selectedCustomer.email}</span>
                </div>
              </div>
            </div>
            <div className="text-[12px] text-muted-foreground">
              Last interaction:{" "}
              <span className="font-medium text-foreground">
                {formatDateTime(selectedCustomer.lastInteraction)}
              </span>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <StatCard
            label="Total Conversations"
            value={selectedCustomer.totalConversations}
          />
          <StatCard
            label="Total Messages"
            value={selectedCustomer.totalMessages}
          />
          <StatCard
            label="Total API Tokens"
            value={formatNumber(selectedCustomer.totalApiTokens)}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Conversation History</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {selectedCustomer.recentConversations.map((convId) => (
                <Button
                  key={convId}
                  variant="outline"
                  size="sm"
                  onClick={() => navigate(`/conversations/${convId}`)}
                  className="font-mono text-[12px] text-primary"
                >
                  {convId}
                </Button>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {selectedCustomer.recentActivity.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-md border border-border bg-muted px-3.5 py-2.5 text-[13px]"
                >
                  {item}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  const columns = [
    {
      key: "id",
      label: "Customer ID",
      sortable: true,
      render: (row) => (
        <span className="font-mono text-[12px] text-primary">{row.id}</span>
      ),
    },
    {
      key: "name",
      label: "Customer Name",
      sortable: true,
      render: (row) => (
        <span className="font-medium text-foreground">{row.name}</span>
      ),
    },
    {
      key: "email",
      label: "Email",
      render: (row) => (
        <span className="text-muted-foreground">{row.email}</span>
      ),
    },
    {
      key: "userType",
      label: "User Type",
      sortable: true,
      render: (row) => <StatusBadge status={row.userType} />,
    },
    {
      key: "totalConversations",
      label: "Conversations",
      sortable: true,
      render: (row) => (
        <span className="font-medium">{row.totalConversations}</span>
      ),
    },
    {
      key: "totalMessages",
      label: "Messages",
      sortable: true,
      render: (row) => <span className="font-medium">{row.totalMessages}</span>,
    },
    {
      key: "lastInteraction",
      label: "Last Interaction",
      sortable: true,
      render: (row) => (
        <span className="text-muted-foreground">
          {formatDateTime(row.lastInteraction)}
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
            <DropdownMenuItem onClick={() => navigate(`/customers/${row.id}`)}>
              <Eye className="h-3.5 w-3.5 text-muted-foreground" />
              View Profile
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => {
                navigator.clipboard?.writeText(row.id);
                addToast({
                  title: "Copied Customer ID",
                  description: row.id,
                  type: "success",
                });
              }}
            >
              Copy Customer ID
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
          Customers
        </h1>
        <p className="mt-0.5 text-[13px] text-muted-foreground">
          Authenticated shoppers and guest sessions interacting with Nexbot.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Total Customers" value={stats.total} icon={Users} />
        <StatCard
          label="Active Customers"
          value={stats.active}
          icon={UserCheck}
        />
        <StatCard label="Guest Users" value={stats.guests} icon={UserPlus} />
        <StatCard label="Returning" value={stats.returning} icon={Users} />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SearchInput
          value={search}
          onChange={(v) => {
            setSearch(v);
            setPage(1);
          }}
          placeholder="Search by name or email..."
          className="w-full sm:max-w-xs"
        />
        <div className="flex flex-wrap items-center gap-3">
          <FilterDropdown
            label="Type"
            value={userTypeFilter}
            onChange={(v) => {
              setUserTypeFilter(v);
              setPage(1);
            }}
            options={[
              { value: "all", label: "All Types" },
              { value: "Authenticated", label: "Authenticated" },
              { value: "Guest", label: "Guest" },
            ]}
          />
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
              { value: "Inactive", label: "Inactive" },
            ]}
          />
        </div>
      </div>

      <DataTable
        columns={columns}
        data={paginated.items}
        onRowClick={(row) => navigate(`/customers/${row.id}`)}
        sortBy={sortBy}
        sortOrder={sortOrder}
        onSort={handleSort}
        pagination={paginated}
        onPageChange={setPage}
      />
    </div>
  );
}
