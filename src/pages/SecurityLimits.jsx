import {
  Bell,
  Lock,
  Pencil,
  Plus,
  RotateCcw,
  Save,
  Shield,
  UserPlus,
} from "lucide-react";
import { useState } from "react";
import ConfirmDialog from "@/components/common/ConfirmDialog";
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
import { DEFAULT_SECURITY_CONFIG, INITIAL_ADMINS } from "@/data/securityData";
import { useDashboardStore } from "@/store/useDashboardStore";

export default function SecurityLimits() {
  const [config, setConfig] = useState(DEFAULT_SECURITY_CONFIG);
  const [admins, setAdmins] = useState(INITIAL_ADMINS);
  const [resetDialogOpen, setResetDialogOpen] = useState(false);
  const [addAdminOpen, setAddAdminOpen] = useState(false);
  const [editingAdmin, setEditingAdmin] = useState(null);
  const [newAdmin, setNewAdmin] = useState({
    name: "",
    email: "",
    role: "Analyst",
    status: "Active",
  });
  const addToast = useDashboardStore((s) => s.addToast);

  const updateField = (section, key, value) => {
    setConfig((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [key]: value,
      },
    }));
  };

  const handleSaveAll = () => {
    addToast({
      title: "Security & limits saved",
      description:
        "Updated local rate limits, token caps, and protection rules.",
      type: "success",
    });
  };

  const handleResetDefaults = () => {
    setConfig(DEFAULT_SECURITY_CONFIG);
    addToast({
      title: "Security settings reset",
      description: "Restored default limits and protection policies.",
      type: "info",
    });
  };

  const handleAddAdmin = (e) => {
    e.preventDefault();
    if (!newAdmin.name.trim() || !newAdmin.email.includes("@")) {
      addToast({
        title: "Invalid admin details",
        description: "Enter a valid name and email.",
        type: "error",
      });
      return;
    }
    setAdmins((prev) => [
      ...prev,
      {
        id: `adm-${Date.now()}`,
        ...newAdmin,
        name: newAdmin.name.trim(),
        email: newAdmin.email.trim(),
      },
    ]);
    setNewAdmin({ name: "", email: "", role: "Analyst", status: "Active" });
    setAddAdminOpen(false);
    addToast({
      title: "Admin added",
      description: newAdmin.email,
      type: "success",
    });
  };

  const handleSaveAdminRole = (e) => {
    e.preventDefault();
    setAdmins((prev) =>
      prev.map((a) => (a.id === editingAdmin.id ? editingAdmin : a)),
    );
    setEditingAdmin(null);
    addToast({ title: "Admin role updated", type: "success" });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-[24px] font-semibold tracking-tight text-foreground sm:text-[26px]">
            Security & Limits
          </h1>
          <p className="mt-1 text-[13px] text-muted-foreground">
            Configure rate limiting, token caps, abuse protection, usage alerts,
            and admin access.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={() => setResetDialogOpen(true)}>
            <RotateCcw className="h-3.5 w-3.5 text-muted-foreground" />
            Reset Defaults
          </Button>
          <Button onClick={handleSaveAll}>
            <Save className="h-3.5 w-3.5" />
            Save Changes
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <Card>
          <CardHeader className="flex-row items-center justify-between space-y-0 pb-4">
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-primary" />
              1. Rate Limiting
            </CardTitle>
            <div className="flex items-center gap-2">
              <Switch
                checked={config.rateLimiting.enabled}
                onCheckedChange={(checked) =>
                  updateField("rateLimiting", "enabled", checked)
                }
              />
              <span className="text-[12px] font-medium">Enabled</span>
            </div>
          </CardHeader>
          <CardContent className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="space-y-1.5">
              <Label>Req/min per User</Label>
              <Input
                type="number"
                value={config.rateLimiting.requestsPerMinUser}
                onChange={(e) =>
                  updateField(
                    "rateLimiting",
                    "requestsPerMinUser",
                    Number(e.target.value),
                  )
                }
              />
            </div>
            <div className="space-y-1.5">
              <Label>Req/min per IP</Label>
              <Input
                type="number"
                value={config.rateLimiting.requestsPerMinIp}
                onChange={(e) =>
                  updateField(
                    "rateLimiting",
                    "requestsPerMinIp",
                    Number(e.target.value),
                  )
                }
              />
            </div>
            <div className="space-y-1.5">
              <Label>Max Concurrent</Label>
              <Input
                type="number"
                value={config.rateLimiting.maxConcurrentRequests}
                onChange={(e) =>
                  updateField(
                    "rateLimiting",
                    "maxConcurrentRequests",
                    Number(e.target.value),
                  )
                }
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-4">
            <CardTitle>2. Request Limits</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="space-y-1.5">
              <Label>Max Message Length</Label>
              <Input
                type="number"
                value={config.requestLimits.maxMessageLength}
                onChange={(e) =>
                  updateField(
                    "requestLimits",
                    "maxMessageLength",
                    Number(e.target.value),
                  )
                }
              />
            </div>
            <div className="space-y-1.5">
              <Label>Timeout (ms)</Label>
              <Input
                type="number"
                value={config.requestLimits.maxRequestTimeoutMs}
                onChange={(e) =>
                  updateField(
                    "requestLimits",
                    "maxRequestTimeoutMs",
                    Number(e.target.value),
                  )
                }
              />
            </div>
            <div className="space-y-1.5">
              <Label>Max History Turns</Label>
              <Input
                type="number"
                value={config.requestLimits.maxConversationHistory}
                onChange={(e) =>
                  updateField(
                    "requestLimits",
                    "maxConversationHistory",
                    Number(e.target.value),
                  )
                }
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-4">
            <CardTitle>3. Token Limits</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label>Max Output Tokens</Label>
              <Input
                type="number"
                value={config.tokenLimits.maxOutputTokens}
                onChange={(e) =>
                  updateField(
                    "tokenLimits",
                    "maxOutputTokens",
                    Number(e.target.value),
                  )
                }
              />
            </div>
            <div className="space-y-1.5">
              <Label>Max Context Size</Label>
              <Input
                type="number"
                value={config.tokenLimits.maxContextSize}
                onChange={(e) =>
                  updateField(
                    "tokenLimits",
                    "maxContextSize",
                    Number(e.target.value),
                  )
                }
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2">
              <Lock className="h-4 w-4 text-primary" />
              4. Authentication & 5. Abuse Protection
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2.5 text-[13px]">
            {[
              {
                section: "authentication",
                key: "requireAuthForOrderTools",
                label: "Require authentication for order tracking tools",
              },
              {
                section: "authentication",
                key: "allowGuestBrowsing",
                label: "Allow anonymous guest product search",
              },
              {
                section: "abuseProtection",
                key: "profanityFilter",
                label: "Enable storefront profanity filter",
              },
              {
                section: "abuseProtection",
                key: "promptInjectionGuard",
                label: "Enable prompt-injection guardrails",
              },
              {
                section: "abuseProtection",
                key: "autoBlockAbusiveIp",
                label: "Auto-throttle abusive IP addresses",
              },
            ].map((item) => (
              <div
                key={item.key}
                className="flex items-center justify-between rounded-lg border border-border bg-muted px-3.5 py-2.5"
              >
                <span>{item.label}</span>
                <Switch
                  checked={config[item.section][item.key]}
                  onCheckedChange={(checked) =>
                    updateField(item.section, item.key, checked)
                  }
                />
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-4 w-4 text-[#D97706]" />
              6. Usage Alerts
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <Label>Daily Usage Warning (%)</Label>
              <Input
                type="number"
                value={config.usageAlerts.dailyUsageWarningPct}
                onChange={(e) =>
                  updateField(
                    "usageAlerts",
                    "dailyUsageWarningPct",
                    Number(e.target.value),
                  )
                }
              />
            </div>
            <div className="space-y-1.5">
              <Label>Monthly Budget Warning (%)</Label>
              <Input
                type="number"
                value={config.usageAlerts.monthlyBudgetWarningPct}
                onChange={(e) =>
                  updateField(
                    "usageAlerts",
                    "monthlyBudgetWarningPct",
                    Number(e.target.value),
                  )
                }
              />
            </div>
            <div className="space-y-1.5">
              <Label>Failed Request Threshold (per hr)</Label>
              <Input
                type="number"
                value={config.usageAlerts.failedRequestThreshold}
                onChange={(e) =>
                  updateField(
                    "usageAlerts",
                    "failedRequestThreshold",
                    Number(e.target.value),
                  )
                }
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 7. Admin Access */}
      <Card className="overflow-hidden">
        <CardHeader className="flex-row items-center justify-between space-y-0 border-b border-border py-4">
          <div>
            <CardTitle>7. Admin Access</CardTitle>
            <CardDescription className="mt-1">
              Manage team members with console access.
            </CardDescription>
          </div>
          <Button size="sm" onClick={() => setAddAdminOpen(true)}>
            <Plus className="h-3.5 w-3.5" />
            Add Admin
          </Button>
        </CardHeader>
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead>Admin Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {admins.map((adm) => (
              <TableRow key={adm.id}>
                <TableCell className="font-medium">{adm.name}</TableCell>
                <TableCell className="text-muted-foreground">
                  {adm.email}
                </TableCell>
                <TableCell>
                  <StatusBadge status={adm.role} />
                </TableCell>
                <TableCell>
                  <StatusBadge status={adm.status} />
                </TableCell>
                <TableCell>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setEditingAdmin({ ...adm })}
                  >
                    <Pencil className="h-3 w-3 text-muted-foreground" />
                    Edit Role
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>

      {/* Add Admin Dialog */}
      <Dialog open={addAdminOpen} onOpenChange={setAddAdminOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Workspace Admin</DialogTitle>
            <DialogDescription>
              Grant local prototype console access
            </DialogDescription>
          </DialogHeader>
          <form
            id="add-admin-form"
            onSubmit={handleAddAdmin}
            className="space-y-4"
          >
            <div className="space-y-1.5">
              <Label>Full Name</Label>
              <Input
                value={newAdmin.name}
                onChange={(e) =>
                  setNewAdmin((a) => ({ ...a, name: e.target.value }))
                }
                placeholder="Jordan Lee"
              />
            </div>
            <div className="space-y-1.5">
              <Label>Email</Label>
              <Input
                type="email"
                value={newAdmin.email}
                onChange={(e) =>
                  setNewAdmin((a) => ({ ...a, email: e.target.value }))
                }
                placeholder="jordan.lee@nexbot.io"
              />
            </div>
            <div className="space-y-1.5">
              <Label>Role</Label>
              <Select
                value={newAdmin.role}
                onValueChange={(v) => setNewAdmin((a) => ({ ...a, role: v }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Admin">Admin</SelectItem>
                  <SelectItem value="Analyst">Analyst</SelectItem>
                  <SelectItem value="Support">Support</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </form>
          <DialogFooter>
            <Button variant="outline" onClick={() => setAddAdminOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" form="add-admin-form">
              <UserPlus className="h-3.5 w-3.5" />
              Add Member
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Admin Role Dialog */}
      <Dialog
        open={Boolean(editingAdmin)}
        onOpenChange={(open) => !open && setEditingAdmin(null)}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editingAdmin ? `Edit ${editingAdmin.name}` : ""}
            </DialogTitle>
            <DialogDescription>
              Update role and workspace access status
            </DialogDescription>
          </DialogHeader>
          {editingAdmin && (
            <form
              id="edit-admin-form"
              onSubmit={handleSaveAdminRole}
              className="space-y-4"
            >
              <div className="space-y-1.5">
                <Label>Role</Label>
                <Select
                  value={editingAdmin.role}
                  onValueChange={(v) =>
                    setEditingAdmin((a) => ({ ...a, role: v }))
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Owner">Owner</SelectItem>
                    <SelectItem value="Admin">Admin</SelectItem>
                    <SelectItem value="Analyst">Analyst</SelectItem>
                    <SelectItem value="Support">Support</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>Access Status</Label>
                <Select
                  value={editingAdmin.status}
                  onValueChange={(v) =>
                    setEditingAdmin((a) => ({ ...a, status: v }))
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Active">Active</SelectItem>
                    <SelectItem value="Inactive">Inactive</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </form>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditingAdmin(null)}>
              Cancel
            </Button>
            <Button type="submit" form="edit-admin-form">
              Save Role
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        isOpen={resetDialogOpen}
        onClose={() => setResetDialogOpen(false)}
        onConfirm={handleResetDefaults}
        title="Reset Security & Limits"
        description="This will restore all rate limits, token caps, and abuse protection toggles to their default values."
        confirmText="Reset to Default"
      />
    </div>
  );
}
