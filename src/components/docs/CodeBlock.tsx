import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { Highlight, type PrismTheme } from "prism-react-renderer";
import { toast } from "@gd3v/ui";
import { copyToClipboard } from "@gd3v/utils";

const CODE_THEME: PrismTheme = {
  plain: {
    color: "#e5e7eb",
    backgroundColor: "transparent",
  },
  styles: [
    {
      types: ["comment", "prolog", "doctype", "cdata"],
      style: { color: "#94a3b8", fontStyle: "italic" },
    },
    {
      types: ["punctuation"],
      style: { color: "#cbd5e1" },
    },
    {
      types: ["property", "tag", "constant", "symbol", "deleted"],
      style: { color: "#fca5a5" },
    },
    {
      types: ["boolean", "number"],
      style: { color: "#fcd34d" },
    },
    {
      types: ["selector", "attr-name", "string", "char", "builtin", "inserted"],
      style: { color: "#86efac" },
    },
    {
      types: ["operator", "entity", "url", "variable"],
      style: { color: "#93c5fd" },
    },
    {
      types: ["atrule", "attr-value", "function", "class-name"],
      style: { color: "#c4b5fd" },
    },
    {
      types: ["keyword"],
      style: { color: "#f0abfc" },
    },
    {
      types: ["regex", "important"],
      style: { color: "#fbbf24" },
    },
  ],
};

const LANGUAGE_ALIASES: Record<string, string> = {
  html: "markup",
  xml: "markup",
  svg: "markup",
  sh: "bash",
  shell: "bash",
  ts: "typescript",
  js: "javascript",
  text: "plain",
  txt: "plain",
};

export function CodeBlock({
  code,
  title = "Example",
  language = "tsx",
}: {
  code: string;
  title?: string;
  language?: string;
}) {
  const [copied, setCopied] = useState(false);
  const prismLanguage = LANGUAGE_ALIASES[language] ?? language;

  async function handleCopy() {
    const ok = await copyToClipboard(code);
    if (!ok) {
      toast.error("Could not copy the code");
      return;
    }

    setCopied(true);
    toast.success({ title: "Copied to clipboard", duration: 1800 });
    window.setTimeout(() => setCopied(false), 1600);
  }

  return (
    <div
      className="overflow-hidden rounded-[10px] border"
      style={{ borderColor: "var(--docs-code-border)", backgroundColor: "var(--docs-code-bg)" }}
    >
      <div
        className="flex min-h-14 items-center justify-between gap-3 border-b px-3 py-2 pl-4"
        style={{ borderColor: "var(--docs-code-border)", backgroundColor: "var(--docs-code-header)" }}
      >
        <div className="flex min-w-0 items-center gap-2">
          <span className="truncate text-[12px] font-medium" style={{ color: "var(--docs-code-text)" }}>
            {title}
          </span>
          <span className="font-mono text-[11px]" style={{ color: "var(--docs-code-muted)" }}>
            {language}
          </span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-md border px-3 text-[12px] font-medium transition-colors hover:brightness-125"
          style={{
            borderColor: "var(--docs-code-border)",
            color: copied ? "#6ee7b7" : "var(--docs-code-text)",
            backgroundColor: "color-mix(in srgb, var(--docs-code-text) 7%, transparent)",
          }}
          aria-label={copied ? "Copied code" : "Copy code"}
        >
          {copied ? (
            <Check size={14} strokeWidth={1.8} aria-hidden="true" />
          ) : (
            <Copy size={14} strokeWidth={1.8} aria-hidden="true" />
          )}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>

      <Highlight code={code} language={prismLanguage} theme={CODE_THEME}>
        {({ className, style, tokens, getLineProps, getTokenProps }) => (
          <pre
            className={`docs-code-scroll overflow-x-auto p-4 font-mono text-[13px] leading-[1.65] ${className}`}
            style={{ ...style, backgroundColor: "transparent" }}
          >
            {tokens.map((line, lineIndex) => {
              const lineProps = getLineProps({ line });
              return (
                <div
                  key={lineIndex}
                  {...lineProps}
                  className={`${lineProps.className ?? ""} min-h-[1.65em]`}
                >
                  {line.map((token, tokenIndex) => (
                    <span key={tokenIndex} {...getTokenProps({ token })} />
                  ))}
                </div>
              );
            })}
          </pre>
        )}
      </Highlight>
    </div>
  );
}
