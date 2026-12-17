import {
  Bell,
  Bot,
  MessageSquare,
  Plus,
  RotateCcw,
  Save,
  Sliders,
  Trash2,
  Wrench,
} from "lucide-react";
import { useEffect, useState } from "react";
import ConfirmDialog from "@/components/common/ConfirmDialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { DEFAULT_SETTINGS } from "@/data/settingsData";
import { useDashboardStore } from "@/store/useDashboardStore";

const STORAGE_KEY = "nexbot_dashboard_settings_v1";

const TABS = [
  { id: "general", label: "General", icon: Sliders },
  { id: "aiBehavior", label: "AI Behavior", icon: Bot },
  { id: "chatInterface", label: "Chat Interface", icon: MessageSquare },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "maintenance", label: "Maintenance", icon: Wrench },
];

function loadSavedSettings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export default function Settings() {
  const [activeTab, setActiveTab] = useState("general");
  const [savedSnapshot, setSavedSnapshot] = useState(() => loadSavedSettings());
  const [settings, setSettings] = useState(() => loadSavedSettings());
  const [newQuestion, setNewQuestion] = useState("");
  const [resetOpen, setResetOpen] = useState(false);
  const addToast = useDashboardStore((s) => s.addToast);

  const hasUnsavedChanges =
    JSON.stringify(settings) !== JSON.stringify(savedSnapshot);

  useEffect(() => {
    const handleBeforeUnload = (e) => {
      if (hasUnsavedChanges) {
        e.preventDefault();
        e.returnValue = "";
      }
    };
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [hasUnsavedChanges]);

  const updateSection = (section, key, value) => {
    setSettings((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [key]: value,
      },
    }));
  };

  const handleSave = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
      setSavedSnapshot(settings);
      addToast({
        title: "Settings saved",
        description: "Persisted to browser localStorage.",
        type: "success",
      });
    } catch {
      addToast({
        title: "Save failed",
        description: "Unable to write to localStorage.",
        type: "error",
      });
    }
  };

  const handleResetConfirm = () => {
    localStorage.removeItem(STORAGE_KEY);
    setSettings(DEFAULT_SETTINGS);
    setSavedSnapshot(DEFAULT_SETTINGS);
    addToast({
      title: "Settings reset",
      description: "Restored factory defaults.",
      type: "info",
    });
  };

  const addSuggestedQuestion = () => {
    if (!newQuestion.trim()) return;
    updateSection("chatInterface", "suggestedQuestions", [
      ...settings.chatInterface.suggestedQuestions,
      newQuestion.trim(),
    ]);
    setNewQuestion("");
  };

  const removeSuggestedQuestion = (idx) => {
    updateSection(
      "chatInterface",
      "suggestedQuestions",
      settings.chatInterface.suggestedQuestions.filter((_, i) => i !== idx),
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-[24px] font-semibold tracking-tight text-foreground sm:text-[26px]">
              Settings
            </h1>
            {hasUnsavedChanges && (
              <Badge variant="warning">Unsaved changes</Badge>
            )}
          </div>
          <p className="mt-1 text-[13px] text-muted-foreground">
            Configure Nexbot behavior, storefront chat widget appearance, and
            alerts.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={() => setResetOpen(true)}>
            <RotateCcw className="h-3.5 w-3.5 text-muted-foreground" />
            Reset
          </Button>
          <Button onClick={handleSave}>
            <Save className="h-3.5 w-3.5" />
            Save Settings
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="h-auto flex-wrap justify-start">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            return (
              <TabsTrigger key={tab.id} value={tab.id}>
                <Icon className="h-3.5 w-3.5" />
                {tab.label}
              </TabsTrigger>
            );
          })}
        </TabsList>

        <Card className="mt-4">
          <CardContent className="p-6">
            <TabsContent value="general" className="mt-0 max-w-2xl space-y-4">
              <h2 className="text-[16px] font-semibold">General Settings</h2>
              <div className="space-y-1.5">
                <Label>Chatbot Name</Label>
                <Input
                  value={settings.general.chatbotName}
                  onChange={(e) =>
                    updateSection("general", "chatbotName", e.target.value)
                  }
                />
              </div>
              <div className="space-y-1.5">
                <Label>Description</Label>
                <Textarea
                  rows={2}
                  value={settings.general.description}
                  onChange={(e) =>
                    updateSection("general", "description", e.target.value)
                  }
                />
              </div>
              <div className="space-y-1.5">
                <Label>Welcome Message</Label>
                <Textarea
                  rows={2}
                  value={settings.general.welcomeMessage}
                  onChange={(e) =>
                    updateSection("general", "welcomeMessage", e.target.value)
                  }
                />
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label>Default Language</Label>
                  <Select
                    value={settings.general.defaultLanguage}
                    onValueChange={(v) =>
                      updateSection("general", "defaultLanguage", v)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="English (US)">English (US)</SelectItem>
                      <SelectItem value="English (UK)">English (UK)</SelectItem>
                      <SelectItem value="Spanish">Spanish</SelectItem>
                      <SelectItem value="French">French</SelectItem>
                      <SelectItem value="German">German</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label>Time Zone</Label>
                  <Select
                    value={settings.general.timezone}
                    onValueChange={(v) =>
                      updateSection("general", "timezone", v)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="UTC-05:00 (Eastern Time)">
                        UTC-05:00 (Eastern Time)
                      </SelectItem>
                      <SelectItem value="UTC-08:00 (Pacific Time)">
                        UTC-08:00 (Pacific Time)
                      </SelectItem>
                      <SelectItem value="UTC+00:00 (UTC)">
                        UTC+00:00 (UTC)
                      </SelectItem>
                      <SelectItem value="UTC+01:00 (Central European)">
                        UTC+01:00 (Central European)
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </TabsContent>

            <TabsContent
              value="aiBehavior"
              className="mt-0 max-w-2xl space-y-4"
            >
              <h2 className="text-[16px] font-semibold">AI Behavior</h2>
              <div className="space-y-1.5">
                <Label>System Prompt</Label>
                <Textarea
                  rows={4}
                  value={settings.aiBehavior.systemPrompt}
                  onChange={(e) =>
                    updateSection("aiBehavior", "systemPrompt", e.target.value)
                  }
                  className="font-mono text-[12px]"
                />
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="space-y-1.5">
                  <Label>Response Style</Label>
                  <Select
                    value={settings.aiBehavior.responseStyle}
                    onValueChange={(v) =>
                      updateSection("aiBehavior", "responseStyle", v)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Balanced & Helpful">
                        Balanced & Helpful
                      </SelectItem>
                      <SelectItem value="Concise & Direct">
                        Concise & Direct
                      </SelectItem>
                      <SelectItem value="Detailed & Consultative">
                        Detailed & Consultative
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label>Default Model</Label>
                  <Select
                    value={settings.aiBehavior.defaultModel}
                    onValueChange={(v) =>
                      updateSection("aiBehavior", "defaultModel", v)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="GPT-6">GPT-6</SelectItem>
                      <SelectItem value="GPT-5.6">GPT-5.6</SelectItem>
                      <SelectItem value="GPT-5.5">GPT-5.5</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label>Max Response Length</Label>
                  <Input
                    type="number"
                    value={settings.aiBehavior.maxResponseLength}
                    onChange={(e) =>
                      updateSection(
                        "aiBehavior",
                        "maxResponseLength",
                        Number(e.target.value),
                      )
                    }
                  />
                </div>
              </div>
              <div className="flex items-center justify-between rounded-lg border border-border bg-muted px-4 py-3">
                <span className="text-[13px] font-medium">
                  Enable Streaming Responses
                </span>
                <Switch
                  checked={settings.aiBehavior.streamingEnabled}
                  onCheckedChange={(checked) =>
                    updateSection("aiBehavior", "streamingEnabled", checked)
                  }
                />
              </div>
            </TabsContent>

            <TabsContent
              value="chatInterface"
              className="mt-0 max-w-2xl space-y-4"
            >
              <h2 className="text-[16px] font-semibold">Chat Interface</h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label>Chatbot Title</Label>
                  <Input
                    value={settings.chatInterface.chatbotTitle}
                    onChange={(e) =>
                      updateSection(
                        "chatInterface",
                        "chatbotTitle",
                        e.target.value,
                      )
                    }
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Primary Accent Color</Label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={settings.chatInterface.primaryColor}
                      onChange={(e) =>
                        updateSection(
                          "chatInterface",
                          "primaryColor",
                          e.target.value,
                        )
                      }
                      className="h-9 w-12 cursor-pointer rounded-md border border-input bg-card p-0.5"
                    />
                    <Input
                      value={settings.chatInterface.primaryColor}
                      onChange={(e) =>
                        updateSection(
                          "chatInterface",
                          "primaryColor",
                          e.target.value,
                        )
                      }
                      className="font-mono"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <Label>Welcome Screen Text</Label>
                <Input
                  value={settings.chatInterface.welcomeScreenText}
                  onChange={(e) =>
                    updateSection(
                      "chatInterface",
                      "welcomeScreenText",
                      e.target.value,
                    )
                  }
                />
              </div>

              <div className="space-y-2">
                <Label>Suggested Questions</Label>
                <div className="space-y-2">
                  {settings.chatInterface.suggestedQuestions.map((q, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between rounded-lg border border-border bg-muted px-3 py-2 text-[13px]"
                    >
                      <span>{q}</span>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 text-muted-foreground hover:text-destructive"
                        onClick={() => removeSuggestedQuestion(idx)}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  ))}
                </div>
                <div className="flex gap-2">
                  <Input
                    value={newQuestion}
                    onChange={(e) => setNewQuestion(e.target.value)}
                    placeholder="Add suggested question..."
                  />
                  <Button variant="outline" onClick={addSuggestedQuestion}>
                    <Plus className="h-3.5 w-3.5" />
                    Add
                  </Button>
                </div>
              </div>

              <div className="flex items-center justify-between rounded-lg border border-border bg-muted px-4 py-3">
                <span className="text-[13px] font-medium">
                  Show Typing Indicator
                </span>
                <Switch
                  checked={settings.chatInterface.typingIndicator}
                  onCheckedChange={(checked) =>
                    updateSection("chatInterface", "typingIndicator", checked)
                  }
                />
              </div>
            </TabsContent>

            <TabsContent
              value="notifications"
              className="mt-0 max-w-2xl space-y-3"
            >
              <h2 className="mb-2 text-[16px] font-semibold">
                Notification Preferences
              </h2>
              {[
                {
                  key: "apiErrors",
                  label: "API error notifications",
                  desc: "Notify admins when simulated API calls return 4xx/5xx.",
                },
                {
                  key: "usageLimits",
                  label: "Usage limit notifications",
                  desc: "Alert when token or monthly budget thresholds are reached.",
                },
                {
                  key: "failedRequests",
                  label: "Failed request notifications",
                  desc: "Trigger alerts on tool execution timeouts.",
                },
                {
                  key: "systemAlerts",
                  label: "System alerts",
                  desc: "Receive announcements and configuration audit summaries.",
                },
              ].map((item) => (
                <div
                  key={item.key}
                  className="flex items-center justify-between rounded-lg border border-border bg-muted px-4 py-3"
                >
                  <div>
                    <p className="text-[13px] font-medium">{item.label}</p>
                    <p className="text-[12px] text-muted-foreground">
                      {item.desc}
                    </p>
                  </div>
                  <Switch
                    checked={settings.notifications[item.key]}
                    onCheckedChange={(checked) =>
                      updateSection("notifications", item.key, checked)
                    }
                  />
                </div>
              ))}
            </TabsContent>

            <TabsContent
              value="maintenance"
              className="mt-0 max-w-2xl space-y-4"
            >
              <h2 className="text-[16px] font-semibold">Maintenance Mode</h2>
              <div className="flex items-center justify-between rounded-lg border border-border bg-muted px-4 py-3">
                <div>
                  <p className="text-[13px] font-medium">
                    Enable Maintenance Mode
                  </p>
                  <p className="text-[12px] text-muted-foreground">
                    Temporarily pause storefront chatbot responses and display a
                    custom message.
                  </p>
                </div>
                <Switch
                  checked={settings.maintenance.enabled}
                  onCheckedChange={(checked) =>
                    updateSection("maintenance", "enabled", checked)
                  }
                />
              </div>
              <div className="space-y-1.5">
                <Label>Custom Maintenance Message</Label>
                <Textarea
                  rows={3}
                  value={settings.maintenance.message}
                  onChange={(e) =>
                    updateSection("maintenance", "message", e.target.value)
                  }
                />
              </div>
            </TabsContent>
          </CardContent>
        </Card>
      </Tabs>

      <ConfirmDialog
        isOpen={resetOpen}
        onClose={() => setResetOpen(false)}
        onConfirm={handleResetConfirm}
        title="Reset All Settings"
        description="Are you sure you want to reset all Nexbot settings to their default values? This will clear your saved localStorage configuration."
        confirmText="Reset Settings"
      />
    </div>
  );
}
