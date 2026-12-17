import { Activity, Coins, Cpu, DollarSign, Pencil } from "lucide-react";
import { useMemo, useState } from "react";
import { DailyCostChart } from "@/components/charts/CostChart";
import UsageChart from "@/components/charts/UsageChart";
import DataTable from "@/components/common/DataTable";
import DateRangePicker from "@/components/common/DateRangePicker";
import FilterDropdown from "@/components/common/FilterDropdown";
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import {
  INITIAL_BUDGET,
  INITIAL_USAGE_RECORDS,
  USAGE_CHARTS_DATA,
} from "@/data/usageData";
import { useDashboardStore } from "@/store/useDashboardStore";
import { filterAndSortItems, paginateItems } from "@/utils/dataHelpers";
import {
  formatCompactNumber,
  formatCurrency,
  formatDateTime,
  formatNumber,
} from "@/utils/formatters";

export default function UsageCosts() {
  const [range, setRange] = useState("7d");
  const [modelFilter, setModelFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [budget, setBudget] = useState(INITIAL_BUDGET);
  const [budgetModalOpen, setBudgetModalOpen] = useState(false);
  const [budgetForm, setBudgetForm] = useState({
    monthlyBudget: INITIAL_BUDGET.monthlyBudget,
    warningThresholdPct: INITIAL_BUDGET.warningThresholdPct,
  });
  const addToast = useDashboardStore((s) => s.addToast);

  const rangeMultiplier =
    range === "today"
      ? 0.15
      : range === "30d"
        ? 4.1
        : range === "custom"
          ? 2.2
          : 1;

  const filteredRecords = useMemo(
    () =>
      filterAndSortItems(INITIAL_USAGE_RECORDS, {
        filters: { model: modelFilter, status: statusFilter },
        sortBy: "timestamp",
        sortOrder: "desc",
      }),
    [modelFilter, statusFilter],
  );

  const paginated = useMemo(
    () => paginateItems(filteredRecords, page, 6),
    [filteredRecords, page],
  );

  const remaining = Math.max(0, budget.monthlyBudget - budget.consumed);
  const usagePct = Math.min(
    100,
    (budget.consumed / budget.monthlyBudget) * 100,
  );

  const handleSaveBudget = (e) => {
    e.preventDefault();
    if (budgetForm.monthlyBudget < 50) {
      addToast({
        title: "Invalid budget",
        description: "Monthly budget must be at least $50.",
        type: "error",
      });
      return;
    }
    setBudget((prev) => ({
      ...prev,
      monthlyBudget: Number(budgetForm.monthlyBudget),
      warningThresholdPct: Number(budgetForm.warningThresholdPct),
    }));
    setBudgetModalOpen(false);
    addToast({ title: "Simulated budget updated", type: "success" });
  };

  const columns = [
    {
      key: "timestamp",
      label: "Date & Time",
      render: (row) => (
        <span className="text-muted-foreground">
          {formatDateTime(row.timestamp)}
        </span>
      ),
    },
    {
      key: "conversationId",
      label: "Conversation ID",
      render: (row) => (
        <span className="font-mono text-[12px] text-primary">
          {row.conversationId}
        </span>
      ),
    },
    {
      key: "model",
      label: "Model",
      render: (row) => <span className="font-medium">{row.model}</span>,
    },
    {
      key: "inputTokens",
      label: "Input",
      render: (row) => formatNumber(row.inputTokens),
    },
    {
      key: "outputTokens",
      label: "Output",
      render: (row) => formatNumber(row.outputTokens),
    },
    {
      key: "totalTokens",
      label: "Total",
      render: (row) => (
        <span className="font-medium">{formatNumber(row.totalTokens)}</span>
      ),
    },
    {
      key: "cost",
      label: "Est. Cost",
      render: (row) => (
        <span className="font-mono text-[12px]">
          {formatCurrency(row.cost, 4)}
        </span>
      ),
    },
    {
      key: "status",
      label: "Status",
      render: (row) => <StatusBadge status={row.status} />,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-[20px] font-semibold tracking-tight text-foreground">
            Usage & Costs
          </h1>
          <p className="mt-0.5 text-[13px] text-muted-foreground">
            Simulated token consumption and estimated API expenses (not live
            OpenAI billing).
          </p>
        </div>
        <DateRangePicker
          value={range}
          onChange={setRange}
          options={[
            { value: "today", label: "Today" },
            { value: "7d", label: "Last 7 Days" },
            { value: "30d", label: "Last 30 Days" },
            { value: "custom", label: "Custom" },
          ]}
        />
      </div>

      {/* 4 Core KPIs */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Total API Requests"
          value={formatNumber(Math.round(94110 * rangeMultiplier))}
          change="+11.2%"
          trend="up"
          icon={Activity}
        />
        <StatCard
          label="Total Tokens"
          value={formatCompactNumber(Math.round(34925000 * rangeMultiplier))}
          change="+9.9%"
          trend="up"
          icon={Cpu}
        />
        <StatCard
          label="Estimated Total Cost"
          value={formatCurrency(155.9 * rangeMultiplier)}
          change="+7.6%"
          trend="up"
          icon={DollarSign}
        />
        <StatCard
          label="Avg Cost / Conversation"
          value={formatCurrency(0.0178, 4)}
          change="-3.2%"
          trend="up"
          icon={Coins}
        />
      </div>

      {/* Monthly Budget */}
      <Card>
        <CardHeader className="flex-row items-center justify-between space-y-0 pb-3">
          <div>
            <CardTitle>Monthly Budget</CardTitle>
            <CardDescription className="mt-1">
              {formatCurrency(budget.consumed)} of{" "}
              {formatCurrency(budget.monthlyBudget)} used ({usagePct.toFixed(1)}
              %) · {formatCurrency(remaining)} remaining
            </CardDescription>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setBudgetForm({
                monthlyBudget: budget.monthlyBudget,
                warningThresholdPct: budget.warningThresholdPct,
              });
              setBudgetModalOpen(true);
            }}
          >
            <Pencil className="h-3.5 w-3.5 text-muted-foreground" />
            Edit Budget
          </Button>
        </CardHeader>
        <CardContent>
          <Progress
            value={usagePct}
            indicatorClassName={
              usagePct >= budget.warningThresholdPct
                ? "bg-[#D97706]"
                : "bg-primary"
            }
          />
        </CardContent>
      </Card>

      {/* 2 Useful Charts */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Daily API Cost</CardTitle>
            <CardDescription>Simulated daily spend in USD</CardDescription>
          </CardHeader>
          <CardContent>
            <DailyCostChart data={USAGE_CHARTS_DATA.dailyCost} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Token Consumption</CardTitle>
            <CardDescription>Daily input token volume</CardDescription>
          </CardHeader>
          <CardContent>
            <UsageChart
              data={USAGE_CHARTS_DATA.tokenConsumption}
              dataKey="inputTokens"
              name="Input Tokens"
              color="#16A34A"
            />
          </CardContent>
        </Card>
      </div>

      {/* Usage Records Table */}
      <div className="space-y-3">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-[14px] font-semibold">Usage Breakdown</h2>
          <div className="flex flex-wrap items-center gap-3">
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
          </div>
        </div>

        <DataTable
          columns={columns}
          data={paginated.items}
          pagination={paginated}
          onPageChange={setPage}
        />
      </div>

      <Dialog open={budgetModalOpen} onOpenChange={setBudgetModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Monthly Budget</DialogTitle>
            <DialogDescription>
              Update simulated monthly spending cap and alert threshold
            </DialogDescription>
          </DialogHeader>
          <form
            id="budget-form"
            onSubmit={handleSaveBudget}
            className="space-y-4"
          >
            <div className="space-y-1.5">
              <Label>Monthly Budget ($ USD)</Label>
              <Input
                type="number"
                min={50}
                step={50}
                value={budgetForm.monthlyBudget}
                onChange={(e) =>
                  setBudgetForm((f) => ({
                    ...f,
                    monthlyBudget: Number(e.target.value),
                  }))
                }
              />
            </div>
            <div className="space-y-1.5">
              <Label>Warning Threshold (%)</Label>
              <Input
                type="number"
                min={10}
                max={100}
                value={budgetForm.warningThresholdPct}
                onChange={(e) =>
                  setBudgetForm((f) => ({
                    ...f,
                    warningThresholdPct: Number(e.target.value),
                  }))
                }
              />
            </div>
          </form>
          <DialogFooter>
            <Button variant="outline" onClick={() => setBudgetModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" form="budget-form">
              Save Budget
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
