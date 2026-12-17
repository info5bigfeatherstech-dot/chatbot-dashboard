import {
  CheckCircle2,
  Cpu,
  Eye,
  EyeOff,
  History,
  KeyRound,
  RefreshCw,
  ShieldAlert,
} from "lucide-react";
import { useState } from "react";
import StatusBadge from "@/components/common/StatusBadge";
import { Badge } from "@/components/ui/badge";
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
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import {
  AVAILABLE_MODELS,
  INITIAL_CONFIG_HISTORY,
  INITIAL_MODEL_CONFIG,
  RECENT_API_ERRORS,
} from "@/data/modelsData";
import { cn } from "@/lib/utils";
import { useDashboardStore } from "@/store/useDashboardStore";
import { formatDateTime } from "@/utils/formatters";

export default function ModelsAPI() {
  const [config, setConfig] = useState(INITIAL_MODEL_CONFIG);
  const [history, setHistory] = useState(INITIAL_CONFIG_HISTORY);
  const [testing, setTesting] = useState(false);
  const [showKey, setShowKey] = useState(false);
  const [keyModalOpen, setKeyModalOpen] = useState(false);
  const [newKeyInput, setNewKeyInput] = useState("");
  const addToast = useDashboardStore((s) => s.addToast);

  const handleTestConnection = () => {
    setTesting(true);
    setTimeout(() => {
      setTesting(false);
      const now = new Date().toISOString();
      setConfig((c) => ({
        ...c,
        connectionStatus: "Connected",
        lastConnectionTest: now,
      }));
      addToast({
        title: "Simulated connection successful",
        description: `Verified ${config.selectedModel} endpoint in 194ms`,
        type: "success",
      });
    }, 650);
  };

  const handleSaveConfig = (e) => {
    e.preventDefault();
    setHistory((prev) => [
      {
        id: `cfg-${Date.now()}`,
        change: `Saved model config (${config.selectedModel}, max ${config.maxOutputTokens} tokens)`,
        actor: "Alex Morgan",
        timestamp: new Date().toISOString(),
      },
      ...prev,
    ]);
    addToast({
      title: "Model configuration saved",
      description: `Primary model: ${config.selectedModel}`,
      type: "success",
    });
  };

  const handleSaveApiKey = (e) => {
    e.preventDefault();
    if (
      !newKeyInput.trim().startsWith("sk-") ||
      newKeyInput.trim().length < 12
    ) {
      addToast({
        title: "Invalid dummy key format",
        description: "Key should start with sk- and be at least 12 characters.",
        type: "error",
      });
      return;
    }
    const trimmed = newKeyInput.trim();
    const masked = `${trimmed.slice(0, 10)}••••••••••••••••••••${trimmed.slice(-4)}`;
    setConfig((c) => ({ ...c, maskedApiKey: masked }));
    setHistory((prev) => [
      {
        id: `cfg-${Date.now()}`,
        change: "Updated simulated OpenAI API key",
        actor: "Alex Morgan",
        timestamp: new Date().toISOString(),
      },
      ...prev,
    ]);
    setNewKeyInput("");
    setKeyModalOpen(false);
    addToast({
      title: "API key updated",
      description: "Stored locally for prototype",
      type: "success",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-[24px] font-semibold tracking-tight text-foreground sm:text-[26px]">
            Models & API
          </h1>
          <p className="mt-1 text-[13px] text-muted-foreground">
            Configure simulated OpenAI model parameters, fallback behavior, and
            API credentials.
          </p>
        </div>
        <Button
          variant="outline"
          onClick={handleTestConnection}
          disabled={testing}
        >
          <RefreshCw
            className={cn("h-4 w-4 text-primary", testing && "animate-spin")}
          />
          {testing ? "Testing Connection..." : "Test Connection"}
        </Button>
      </div>

      {/* API Connection Card */}
      <Card>
        <CardContent className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#EEF2FF] text-primary">
              <Cpu className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-[15px] font-semibold">
                  OpenAI API Integration
                </h2>
                <StatusBadge status={config.connectionStatus} />
              </div>
              <p className="text-[12px] text-muted-foreground">
                Prototype simulation · No external OpenAI API calls are made
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 text-[12px] sm:flex sm:items-center sm:gap-6">
            <div>
              <span className="block text-muted-foreground">Active Model</span>
              <span className="font-semibold">{config.selectedModel}</span>
            </div>
            <div>
              <span className="block text-muted-foreground">Endpoint</span>
              <span className="font-mono">{config.endpoint}</span>
            </div>
            <div>
              <span className="block text-muted-foreground">Last Tested</span>
              <span>{formatDateTime(config.lastConnectionTest)}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Model Configuration */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Model Configuration</CardTitle>
            <CardDescription>
              Select primary model and runtime parameters for Nexbot responses.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSaveConfig} className="space-y-5">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {AVAILABLE_MODELS.map((m) => {
                  const selected = config.selectedModel === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() =>
                        setConfig((c) => ({ ...c, selectedModel: m.id }))
                      }
                      className={cn(
                        "rounded-xl border p-3.5 text-left transition-colors cursor-pointer",
                        selected
                          ? "border-primary bg-[#EEF2FF]/50"
                          : "border-border bg-card hover:border-[#CBD5E1]",
                      )}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[14px] font-semibold">
                          {m.name}
                        </span>
                        {selected && (
                          <CheckCircle2 className="h-4 w-4 text-primary" />
                        )}
                      </div>
                      <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
                        {m.description}
                      </p>
                      <Badge variant="secondary" className="mt-2">
                        Context: {m.maxContext}
                      </Badge>
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label>Fallback Model</Label>
                  <Select
                    value={config.fallbackModel}
                    onValueChange={(v) =>
                      setConfig((c) => ({ ...c, fallbackModel: v }))
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {AVAILABLE_MODELS.map((m) => (
                        <SelectItem key={m.id} value={m.id}>
                          {m.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1.5">
                  <Label>Maximum Output Tokens</Label>
                  <Input
                    type="number"
                    min={256}
                    max={16384}
                    step={128}
                    value={config.maxOutputTokens}
                    onChange={(e) =>
                      setConfig((c) => ({
                        ...c,
                        maxOutputTokens: Number(e.target.value),
                      }))
                    }
                  />
                </div>

                <div className="space-y-2.5">
                  <Label>Temperature ({config.temperature})</Label>
                  <Slider
                    min={0}
                    max={1}
                    step={0.1}
                    value={[config.temperature]}
                    onValueChange={([val]) =>
                      setConfig((c) => ({ ...c, temperature: val }))
                    }
                  />
                </div>

                <div className="space-y-1.5">
                  <Label>Request Timeout (ms)</Label>
                  <Input
                    type="number"
                    min={2000}
                    max={60000}
                    step={1000}
                    value={config.requestTimeoutMs}
                    onChange={(e) =>
                      setConfig((c) => ({
                        ...c,
                        requestTimeoutMs: Number(e.target.value),
                      }))
                    }
                  />
                </div>
              </div>

              <div className="flex items-center justify-between rounded-lg border border-border bg-muted px-4 py-3">
                <div>
                  <p className="text-[13px] font-medium">Streaming Responses</p>
                  <p className="text-[12px] text-muted-foreground">
                    Stream tokens incrementally to the storefront chat widget
                  </p>
                </div>
                <Switch
                  checked={config.streamingEnabled}
                  onCheckedChange={(checked) =>
                    setConfig((c) => ({ ...c, streamingEnabled: checked }))
                  }
                />
              </div>

              <div className="flex justify-end">
                <Button type="submit">Save Configuration</Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Right Column */}
        <div className="space-y-5">
          <Card>
            <CardHeader className="flex-row items-center justify-between space-y-0 pb-2">
              <div className="flex items-center gap-2">
                <KeyRound className="h-4 w-4 text-primary" />
                <CardTitle>API Key</CardTitle>
              </div>
              <Button
                variant="link"
                size="sm"
                onClick={() => setKeyModalOpen(true)}
                className="px-0"
              >
                Change Key
              </Button>
            </CardHeader>
            <CardContent>
              <p className="text-[12px] text-muted-foreground">
                Dummy key stored locally for UI preview.
              </p>
              <div className="mt-3 flex items-center justify-between rounded-lg border border-border bg-muted px-3 py-2">
                <span className="font-mono text-[12px] truncate">
                  {showKey
                    ? "sk-proj-nx94KmDemoPrototypeKey8a2F"
                    : config.maskedApiKey}
                </span>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7 shrink-0"
                  onClick={() => setShowKey((s) => !s)}
                  aria-label={showKey ? "Hide API key" : "Show API key"}
                >
                  {showKey ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2">
                <History className="h-4 w-4 text-muted-foreground" />
                Configuration History
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {history.slice(0, 4).map((item) => (
                <div key={item.id} className="border-l-2 border-border pl-3">
                  <p className="text-[12px] font-medium">{item.change}</p>
                  <p className="text-[11px] text-muted-foreground">
                    {item.actor} · {formatDateTime(item.timestamp)}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2">
                <ShieldAlert className="h-4 w-4 text-destructive" />
                Recent API Errors
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2.5">
              {RECENT_API_ERRORS.map((err) => (
                <div
                  key={err.id}
                  className="rounded-lg border border-[#FECACA] bg-[#FEF2F2] p-3"
                >
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-mono font-semibold text-destructive">
                      {err.status} · {err.code}
                    </span>
                    <span className="text-muted-foreground">
                      {formatDateTime(err.timestamp)}
                    </span>
                  </div>
                  <p className="mt-1 text-[12px]">{err.message}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Update API Key Dialog */}
      <Dialog open={keyModalOpen} onOpenChange={setKeyModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Update Simulated API Key</DialogTitle>
            <DialogDescription>
              Enter a dummy OpenAI key format (e.g. sk-proj-demo123456)
            </DialogDescription>
          </DialogHeader>
          <form
            id="api-key-form"
            onSubmit={handleSaveApiKey}
            className="space-y-2"
          >
            <Label>Dummy API Key</Label>
            <Input
              value={newKeyInput}
              onChange={(e) => setNewKeyInput(e.target.value)}
              placeholder="sk-proj-..."
              className="font-mono"
            />
            <p className="text-[11px] text-muted-foreground">
              Never enter a real production OpenAI API key in this frontend-only
              prototype.
            </p>
          </form>
          <DialogFooter>
            <Button variant="outline" onClick={() => setKeyModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" form="api-key-form">
              Save Key
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
