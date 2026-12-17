import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Code2,
  Pencil,
  Wrench,
  XCircle,
} from "lucide-react";
import { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import CopyButton from "@/components/common/CopyButton";
import EmptyState from "@/components/common/EmptyState";
import FilterDropdown from "@/components/common/FilterDropdown";
import SearchInput from "@/components/common/SearchInput";
import StatCard from "@/components/common/StatCard";
import StatusBadge from "@/components/common/StatusBadge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { INITIAL_AI_TOOLS } from "@/data/aiToolsData";
import { useDashboardStore } from "@/store/useDashboardStore";
import { filterAndSortItems } from "@/utils/dataHelpers";
import {
  formatDateTime,
  formatDuration,
  formatNumber,
} from "@/utils/formatters";

export default function AITools() {
  const { toolId } = useParams();
  const navigate = useNavigate();
  const [tools, setTools] = useState(INITIAL_AI_TOOLS);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [editingTool, setEditingTool] = useState(null);
  const [editForm, setEditForm] = useState({
    description: "",
    timeoutMs: 3000,
    status: "Enabled",
  });
  const addToast = useDashboardStore((s) => s.addToast);

  const selectedTool = useMemo(
    () =>
      toolId ? tools.find((t) => t.id === toolId || t.name === toolId) : null,
    [toolId, tools],
  );

  const stats = useMemo(() => {
    const total = tools.length;
    const enabled = tools.filter((t) => t.status === "Enabled").length;
    const disabled = tools.filter((t) => t.status === "Disabled").length;
    const failures = tools.reduce((acc, t) => acc + t.failures, 0);
    return { total, enabled, disabled, failures };
  }, [tools]);

  const filteredTools = useMemo(
    () =>
      filterAndSortItems(tools, {
        search,
        searchFields: ["name", "description", "category"],
        filters: { category: categoryFilter },
      }),
    [tools, search, categoryFilter],
  );

  const toggleToolStatus = (tool, checked) => {
    const nextStatus = checked ? "Enabled" : "Disabled";
    setTools((prev) =>
      prev.map((t) => (t.id === tool.id ? { ...t, status: nextStatus } : t)),
    );
    addToast({
      title: `${tool.name} ${nextStatus.toLowerCase()}`,
      description: "Updated local tool availability",
      type: nextStatus === "Enabled" ? "success" : "warning",
    });
  };

  const openEditModal = (tool, e) => {
    if (e) e.stopPropagation();
    setEditingTool(tool);
    setEditForm({
      description: tool.description,
      timeoutMs: tool.timeoutMs,
      status: tool.status,
    });
  };

  const handleSaveEdit = (e) => {
    e.preventDefault();
    if (!editForm.description.trim() || editForm.timeoutMs < 500) {
      addToast({
        title: "Validation error",
        description: "Timeout must be at least 500ms.",
        type: "error",
      });
      return;
    }
    setTools((prev) =>
      prev.map((t) =>
        t.id === editingTool.id
          ? {
              ...t,
              description: editForm.description.trim(),
              timeoutMs: Number(editForm.timeoutMs),
              status: editForm.status,
            }
          : t,
      ),
    );
    addToast({
      title: "Tool configuration saved",
      description: editingTool.name,
      type: "success",
    });
    setEditingTool(null);
  };

  const editDialog = (
    <Dialog
      open={Boolean(editingTool)}
      onOpenChange={(open) => !open && setEditingTool(null)}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {editingTool ? `Configure ${editingTool.name}` : ""}
          </DialogTitle>
          <DialogDescription>
            Update tool timeout and availability
          </DialogDescription>
        </DialogHeader>
        <form
          id="edit-tool-form"
          onSubmit={handleSaveEdit}
          className="space-y-4"
        >
          <div className="space-y-1.5">
            <Label>Description</Label>
            <Textarea
              rows={3}
              value={editForm.description}
              onChange={(e) =>
                setEditForm((f) => ({ ...f, description: e.target.value }))
              }
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label>Timeout (ms)</Label>
              <Input
                type="number"
                min={500}
                max={30000}
                step={100}
                value={editForm.timeoutMs}
                onChange={(e) =>
                  setEditForm((f) => ({
                    ...f,
                    timeoutMs: Number(e.target.value),
                  }))
                }
              />
            </div>
            <div className="space-y-1.5">
              <Label>Status</Label>
              <Select
                value={editForm.status}
                onValueChange={(v) => setEditForm((f) => ({ ...f, status: v }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Enabled">Enabled</SelectItem>
                  <SelectItem value="Disabled">Disabled</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </form>
        <DialogFooter>
          <Button variant="outline" onClick={() => setEditingTool(null)}>
            Cancel
          </Button>
          <Button type="submit" form="edit-tool-form">
            Save Changes
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );

  if (toolId) {
    if (!selectedTool) {
      return (
        <div className="space-y-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate("/ai-tools")}
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to AI Tools
          </Button>
          <EmptyState
            title="Tool not found"
            description={`No tool found for "${toolId}".`}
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
              onClick={() => navigate("/ai-tools")}
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back
            </Button>
            <div>
              <h1 className="text-[20px] font-semibold tracking-tight text-foreground font-mono">
                {selectedTool.name}
              </h1>
              <p className="text-[12px] text-muted-foreground">
                {selectedTool.category} · Timeout: {selectedTool.timeoutMs}ms
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <StatusBadge status={selectedTool.status} />
            <Button
              variant="outline"
              size="sm"
              onClick={(e) => openEditModal(selectedTool, e)}
            >
              <Pencil className="h-3.5 w-3.5" />
              Configure
            </Button>
          </div>
        </div>

        <Card>
          <CardContent className="p-4 text-[13px] text-foreground">
            {selectedTool.description}
          </CardContent>
        </Card>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatCard
            label="Total Executions"
            value={formatNumber(selectedTool.totalExecutions)}
          />
          <StatCard
            label="Success Rate"
            value={`${selectedTool.successRate}%`}
          />
          <StatCard
            label="Avg Execution"
            value={formatDuration(selectedTool.avgExecutionMs)}
          />
          <StatCard label="Failures" value={selectedTool.failures} />
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <Card className="overflow-hidden">
            <CardHeader>
              <CardTitle>Parameters</CardTitle>
            </CardHeader>
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead>Name</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Required</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {selectedTool.parameters.map((param) => (
                  <TableRow key={param.name}>
                    <TableCell className="font-mono text-primary">
                      {param.name}
                    </TableCell>
                    <TableCell className="font-mono text-muted-foreground">
                      {param.type}
                    </TableCell>
                    <TableCell>{param.required ? "Yes" : "No"}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>

          <Card>
            <CardHeader className="flex-row items-center justify-between space-y-0">
              <CardTitle>Recent Executions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {selectedTool.recentLogs.map((log) => (
                <div
                  key={log.id}
                  onClick={() =>
                    navigate(`/conversations/${log.conversationId}`)
                  }
                  className="flex items-center justify-between rounded-md border border-border bg-card px-3.5 py-2.5 text-[12px] cursor-pointer hover:bg-muted/60"
                >
                  <div>
                    <span className="font-mono text-primary">
                      {log.conversationId}
                    </span>
                    <span className="ml-2 text-muted-foreground">
                      {formatDateTime(log.timestamp)}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-muted-foreground">
                      {formatDuration(log.durationMs)}
                    </span>
                    <StatusBadge status={log.status} />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader className="flex-row items-center justify-between space-y-0">
            <CardTitle>JSON Schema</CardTitle>
            <CopyButton
              text={JSON.stringify(selectedTool.schema, null, 2)}
              label="Copy Schema"
            />
          </CardHeader>
          <CardContent>
            <pre className="overflow-x-auto rounded-lg border border-border bg-muted p-4 font-mono text-[12px]">
              {JSON.stringify(selectedTool.schema, null, 2)}
            </pre>
          </CardContent>
        </Card>

        {editDialog}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-[20px] font-semibold tracking-tight text-foreground">
          AI Tools
        </h1>
        <p className="mt-0.5 text-[13px] text-muted-foreground">
          Manage backend functions available to the OpenAI model.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Total Tools" value={stats.total} icon={Wrench} />
        <StatCard label="Enabled" value={stats.enabled} icon={CheckCircle2} />
        <StatCard label="Disabled" value={stats.disabled} icon={XCircle} />
        <StatCard
          label="Failures"
          value={stats.failures}
          icon={AlertTriangle}
        />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder="Search tool name or description..."
          className="w-full sm:max-w-xs"
        />
        <FilterDropdown
          label="Category"
          value={categoryFilter}
          onChange={setCategoryFilter}
          options={[
            { value: "all", label: "All Categories" },
            { value: "Catalog", label: "Catalog" },
            { value: "Inventory", label: "Inventory" },
            { value: "Orders", label: "Orders" },
            { value: "Support", label: "Support" },
          ]}
        />
      </div>

      {filteredTools.length === 0 ? (
        <EmptyState
          title="No tools match your filter"
          description="Try another category or search term."
        />
      ) : (
        <Card className="overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead>Tool</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Executions</TableHead>
                <TableHead>Success</TableHead>
                <TableHead>Avg Time</TableHead>
                <TableHead>Enabled</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTools.map((tool) => (
                <TableRow
                  key={tool.id}
                  onClick={() => navigate(`/ai-tools/${tool.id}`)}
                  className="cursor-pointer"
                >
                  <TableCell>
                    <div>
                      <span className="font-mono text-[13px] font-medium text-foreground">
                        {tool.name}
                      </span>
                      <p className="max-w-[300px] truncate text-[12px] text-muted-foreground">
                        {tool.description}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary">{tool.category}</Badge>
                  </TableCell>
                  <TableCell>{formatNumber(tool.totalExecutions)}</TableCell>
                  <TableCell>{tool.successRate}%</TableCell>
                  <TableCell className="text-muted-foreground">
                    {formatDuration(tool.avgExecutionMs)}
                  </TableCell>
                  <TableCell onClick={(e) => e.stopPropagation()}>
                    <Switch
                      checked={tool.status === "Enabled"}
                      onCheckedChange={(checked) =>
                        toggleToolStatus(tool, checked)
                      }
                      aria-label={`Toggle ${tool.name}`}
                    />
                  </TableCell>
                  <TableCell
                    className="text-right"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="inline-flex items-center gap-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={(e) => openEditModal(tool, e)}
                      >
                        <Pencil className="h-3.5 w-3.5" />
                        Edit
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => navigate(`/ai-tools/${tool.id}`)}
                      >
                        <Code2 className="h-3.5 w-3.5" />
                        Schema
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      )}

      {editDialog}
    </div>
  );
}
