import { Languages as LanguagesIcon, Play, RotateCcw, Save } from 'lucide-react';
import { useEffect, useState } from 'react';
import ConfirmDialog from '@/components/common/ConfirmDialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import {
  DEFAULT_LANGUAGE_CONFIG,
  LANGUAGE_RULES,
  PREVIEW_EXAMPLES,
  simulateLanguagePreview,
} from '@/data/languagesData';
import { useDashboardStore } from '@/store/useDashboardStore';

const STORAGE_KEY = 'nexbot_language_settings_v1';

function loadSavedConfig() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_LANGUAGE_CONFIG;
    return { ...DEFAULT_LANGUAGE_CONFIG, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_LANGUAGE_CONFIG;
  }
}

export default function Languages() {
  const [savedSnapshot, setSavedSnapshot] = useState(() => loadSavedConfig());
  const [config, setConfig] = useState(() => loadSavedConfig());
  const [resetOpen, setResetOpen] = useState(false);

  const [sampleMessage, setSampleMessage] = useState('Mera order kaha hai?');
  const [previewLang, setPreviewLang] = useState('Auto');
  const [previewResult, setPreviewResult] = useState(() =>
    simulateLanguagePreview('Mera order kaha hai?', 'Auto', loadSavedConfig())
  );

  const addToast = useDashboardStore((s) => s.addToast);
  const hasUnsavedChanges = JSON.stringify(config) !== JSON.stringify(savedSnapshot);

  useEffect(() => {
    const handleBeforeUnload = (e) => {
      if (hasUnsavedChanges) {
        e.preventDefault();
        e.returnValue = '';
      }
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [hasUnsavedChanges]);

  const toggleLanguage = (id, enabled) => {
    if (!enabled && config.defaultLanguage === id) {
      addToast({
        title: 'Cannot disable default language',
        description: `Switch the default language before disabling ${id}.`,
        type: 'error',
      });
      return;
    }

    const enabledCount = config.supportedLanguages.filter((l) => l.enabled).length;
    if (!enabled && enabledCount <= 1) {
      addToast({
        title: 'At least one language required',
        description: 'Nexbot requires at least one enabled language.',
        type: 'error',
      });
      return;
    }

    setConfig((prev) => ({
      ...prev,
      supportedLanguages: prev.supportedLanguages.map((lang) =>
        lang.id === id ? { ...lang, enabled } : lang
      ),
    }));
  };

  const updateDetection = (key, value) => {
    setConfig((prev) => ({
      ...prev,
      detection: { ...prev.detection, [key]: value },
    }));
  };

  const updatePreferences = (key, value) => {
    setConfig((prev) => ({
      ...prev,
      preferences: { ...prev.preferences, [key]: value },
    }));
  };

  const handleRunPreview = () => {
    if (!sampleMessage.trim()) {
      addToast({
        title: 'Enter a sample message',
        description: 'Type a customer message to preview language detection and response.',
        type: 'error',
      });
      return;
    }
    const result = simulateLanguagePreview(sampleMessage, previewLang, config);
    setPreviewResult(result);
  };

  const handleSave = () => {
    const defaultLangObj = config.supportedLanguages.find((l) => l.id === config.defaultLanguage);
    if (!defaultLangObj?.enabled) {
      addToast({
        title: 'Validation error',
        description: 'The selected default language must be enabled.',
        type: 'error',
      });
      return;
    }

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
      setSavedSnapshot(config);
      addToast({
        title: 'Language settings saved',
        description: 'Localization preferences persisted locally.',
        type: 'success',
      });
    } catch {
      addToast({
        title: 'Save failed',
        description: 'Unable to write to localStorage.',
        type: 'error',
      });
    }
  };

  const handleResetConfirm = () => {
    localStorage.removeItem(STORAGE_KEY);
    setConfig(DEFAULT_LANGUAGE_CONFIG);
    setSavedSnapshot(DEFAULT_LANGUAGE_CONFIG);
    setPreviewResult(simulateLanguagePreview(sampleMessage, previewLang, DEFAULT_LANGUAGE_CONFIG));
    addToast({
      title: 'Language settings reset',
      description: 'Restored default localization configuration.',
      type: 'info',
    });
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-[20px] font-semibold tracking-tight text-foreground">
              Language & Localization
            </h1>
            {hasUnsavedChanges && <Badge variant="warning">Unsaved changes</Badge>}
          </div>
          <p className="mt-0.5 text-[13px] text-muted-foreground">
            Manage chatbot languages, automatic language detection, and response preferences.
          </p>
        </div>
      </div>

      {/* Supported Languages */}
      <Card>
        <CardHeader>
          <CardTitle>Supported Languages</CardTitle>
          <CardDescription>Enable or disable languages available for customer conversations.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {config.supportedLanguages.map((lang) => (
            <div
              key={lang.id}
              className="flex flex-col gap-3 rounded-lg border border-border bg-muted/40 p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-[13px] font-semibold text-foreground">{lang.name}</span>
                  <Badge variant={lang.enabled ? 'success' : 'outline'} className="font-normal">
                    <span className="h-1.5 w-1.5 rounded-full bg-current" />
                    {lang.enabled ? 'Enabled' : 'Disabled'}
                  </Badge>
                </div>
                <p className="text-[12px] text-muted-foreground">{lang.description}</p>
              </div>
              <Switch
                checked={lang.enabled}
                onCheckedChange={(checked) => toggleLanguage(lang.id, checked)}
                aria-label={`Toggle ${lang.name}`}
              />
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Default Language & Language Detection */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Default Language</CardTitle>
            <CardDescription>
              This language will be used when the customer&apos;s preferred language cannot be detected.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <Label htmlFor="default-language">Fallback Language</Label>
            <Select
              value={config.defaultLanguage}
              onValueChange={(v) => setConfig((prev) => ({ ...prev, defaultLanguage: v }))}
            >
              <SelectTrigger id="default-language" className="max-w-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="English">English</SelectItem>
                <SelectItem value="Hinglish">Hinglish</SelectItem>
              </SelectContent>
            </Select>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Response Preferences</CardTitle>
            <CardDescription>Configure tone and style for English and Hinglish replies.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label>English Response Style</Label>
                <Select
                  value={config.preferences.englishStyle}
                  onValueChange={(v) => updatePreferences('englishStyle', v)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Professional">Professional</SelectItem>
                    <SelectItem value="Friendly">Friendly</SelectItem>
                    <SelectItem value="Casual">Casual</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label>Hinglish Response Style</Label>
                <Select
                  value={config.preferences.hinglishStyle}
                  onValueChange={(v) => updatePreferences('hinglishStyle', v)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Natural Hinglish">Natural Hinglish</SelectItem>
                    <SelectItem value="Simple Hinglish">Simple Hinglish</SelectItem>
                    <SelectItem value="Professional Hinglish">Professional Hinglish</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex items-center justify-between rounded-lg border border-border bg-muted/40 px-3.5 py-2.5">
              <div>
                <p className="text-[13px] font-medium">Preserve customer&apos;s language style</p>
                <p className="text-[12px] text-muted-foreground">
                  Match how formally or casually the customer communicates.
                </p>
              </div>
              <Switch
                checked={config.preferences.preserveCustomerStyle}
                onCheckedChange={(checked) => updatePreferences('preserveCustomerStyle', checked)}
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Automatic Language Detection */}
      <Card>
        <CardHeader>
          <CardTitle>Language Detection</CardTitle>
          <CardDescription>Control how Nexbot identifies and responds to incoming customer messages.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {[
            {
              key: 'autoDetect',
              label: 'Enable automatic language detection',
              desc: 'Automatically analyze incoming messages to determine the customer’s language.',
            },
            {
              key: 'detectFromIncoming',
              label: 'Detect language from incoming customer messages',
              desc: 'Evaluate each customer turn rather than locking to the initial greeting.',
            },
            {
              key: 'respondSameLanguage',
              label: 'Respond in the same language as the customer',
              desc: 'Reply in the detected language whenever that language is enabled.',
            },
            {
              key: 'supportMixed',
              label: 'Support mixed English and Hindi messages',
              desc: 'Handle code-switched queries containing both English and Hindi terms.',
            },
          ].map((item) => (
            <div
              key={item.key}
              className="flex items-center justify-between gap-4 rounded-lg border border-border bg-muted/40 px-4 py-3"
            >
              <div>
                <p className="text-[13px] font-medium text-foreground">{item.label}</p>
                <p className="text-[12px] text-muted-foreground">{item.desc}</p>
              </div>
              <Switch
                checked={config.detection[item.key]}
                onCheckedChange={(checked) => updateDetection(item.key, checked)}
              />
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Language Preview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <LanguagesIcon className="h-4 w-4 text-primary" />
            Language Preview
          </CardTitle>
          <CardDescription>
            Test simulated language detection and response formatting using sample customer messages.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[12px] text-muted-foreground">Examples:</span>
            {PREVIEW_EXAMPLES.map((ex) => (
              <Button
                key={ex.label}
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  setSampleMessage(ex.text);
                  setPreviewResult(simulateLanguagePreview(ex.text, previewLang, config));
                }}
                className="h-7 text-[11px]"
              >
                {ex.label}
              </Button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
            <div className="sm:col-span-3 space-y-1.5">
              <Label htmlFor="sample-msg">Sample Customer Message</Label>
              <Textarea
                id="sample-msg"
                rows={2}
                value={sampleMessage}
                onChange={(e) => setSampleMessage(e.target.value)}
                placeholder="Enter a sample customer message..."
              />
            </div>
            <div className="space-y-2">
              <div className="space-y-1.5">
                <Label>Response Language</Label>
                <Select value={previewLang} onValueChange={setPreviewLang}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Auto">Auto-detect</SelectItem>
                    <SelectItem value="English">English</SelectItem>
                    <SelectItem value="Hinglish">Hinglish</SelectItem>
                    <SelectItem value="Hindi">Hindi</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button type="button" onClick={handleRunPreview} className="w-full">
                <Play className="h-3.5 w-3.5" />
                Preview
              </Button>
            </div>
          </div>

          {previewResult && (
            <div className="rounded-lg border border-border bg-muted p-4 space-y-2.5">
              <div className="flex flex-wrap items-center gap-4 text-[12px]">
                <div>
                  <span className="text-muted-foreground">Detected language: </span>
                  <Badge variant="secondary">{previewResult.detectedLanguage}</Badge>
                </div>
                <div>
                  <span className="text-muted-foreground">Selected response language: </span>
                  <Badge variant="indigo">{previewResult.responseLanguage}</Badge>
                </div>
              </div>
              <Separator />
              <div>
                <span className="block text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                  Sample Chatbot Response
                </span>
                <p className="mt-1 text-[13px] leading-relaxed text-foreground">{previewResult.response}</p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Language Rules */}
      <Card>
        <CardHeader>
          <CardTitle>Language Rules</CardTitle>
          <CardDescription>Guiding behavior applied to all storefront responses.</CardDescription>
        </CardHeader>
        <CardContent>
          <ol className="list-decimal space-y-2 pl-5 text-[13px] text-muted-foreground">
            {LANGUAGE_RULES.map((rule, idx) => (
              <li key={idx} className="leading-relaxed">
                <span className="text-foreground">{rule}</span>
              </li>
            ))}
          </ol>
        </CardContent>
      </Card>

      {/* Bottom Save / Reset Bar */}
      <div className="flex flex-col gap-3 rounded-lg border border-border bg-card p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2 text-[12px] text-muted-foreground">
          {hasUnsavedChanges ? (
            <span className="font-medium text-[#D97706]">You have unsaved localization changes.</span>
          ) : (
            <span>All localization settings are saved locally.</span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <Button type="button" variant="outline" onClick={() => setResetOpen(true)}>
            <RotateCcw className="h-3.5 w-3.5 text-muted-foreground" />
            Reset to Default
          </Button>
          <Button type="button" onClick={handleSave}>
            <Save className="h-3.5 w-3.5" />
            Save Changes
          </Button>
        </div>
      </div>

      <ConfirmDialog
        isOpen={resetOpen}
        onClose={() => setResetOpen(false)}
        onConfirm={handleResetConfirm}
        title="Reset Language Settings"
        description="Are you sure you want to reset all language and localization settings to their default values?"
        confirmText="Reset to Default"
      />
    </div>
  );
}
