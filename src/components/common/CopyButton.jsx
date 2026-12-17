import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useDashboardStore } from "@/store/useDashboardStore";

export default function CopyButton({ text, label = "Copy", className = "" }) {
  const [copied, setCopied] = useState(false);
  const addToast = useDashboardStore((s) => s.addToast);

  const handleCopy = async (e) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(String(text));
      setCopied(true);
      addToast({
        title: "Copied to clipboard",
        description: String(text).slice(0, 48),
        type: "success",
      });
      setTimeout(() => setCopied(false), 1800);
    } catch {
      addToast({
        title: "Copy failed",
        description: "Clipboard permission unavailable",
        type: "error",
      });
    }
  };

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      onClick={handleCopy}
      className={cn("h-7 px-2 text-[11px] text-muted-foreground", className)}
    >
      {copied ? (
        <Check className="h-3 w-3 text-[#16A34A]" />
      ) : (
        <Copy className="h-3 w-3" />
      )}
      {label && <span>{copied ? "Copied" : label}</span>}
    </Button>
  );
}
