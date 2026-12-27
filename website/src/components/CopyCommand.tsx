import { useEffect, useState } from "react";

export function CopyCommand({ code, label }: { code: string; label: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  useEffect(() => {
    if (status === "idle") return;
    const timer = setTimeout(() => setStatus("idle"), 2000);
    return () => clearTimeout(timer);
  }, [status]);
  const copy = () =>
    navigator.clipboard.writeText(code).then(
      () => setStatus("copied"),
      () => setStatus("failed"),
    );
  return (
    <div className="command">
      <pre tabIndex={0} aria-label={label}>
        <code>{code}</code>
      </pre>
      <button type="button" onClick={copy} aria-label={`Copy: ${label}`}>
        <span aria-live="polite">
          {{ idle: "Copy", copied: "Copied", failed: "Select and copy" }[status]}
        </span>
      </button>
    </div>
  );
}
