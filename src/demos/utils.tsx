import { useMemo, useState, type ComponentType } from "react";
import {
  Record as GdRecord,
  addToDate,
  charCount,
  copyToClipboard,
  createId,
  deepEqual,
  easyFormatDate,
  filterDataset,
  formatCount,
  formatFileSize,
  formatMoney,
  formatTime,
  generateColor,
  getByPath,
  getFileTypeLabel,
  isBrowser,
  isNode,
  randomNumbers,
  runValidation,
  shuffleAndChunk,
  sortObject,
  stripHtml,
  uniqueChar,
  wordCount,
} from "@gd3v/utils";
import { Button, Input, toast } from "@gd3v/ui";

function RuntimeDemo() {
  return (
    <div className="flex flex-wrap gap-2 font-mono text-[12px]">
      <span className="rounded-md border border-border bg-background px-2.5 py-1.5">
        isBrowser(): <strong className="text-docs-link">{String(isBrowser())}</strong>
      </span>
      <span className="rounded-md border border-border bg-background px-2.5 py-1.5">
        isNode(): <strong className="text-foreground">{String(isNode())}</strong>
      </span>
    </div>
  );
}

function RecordDemo() {
  const [name, setName] = useState("Ada");
  const [email, setEmail] = useState("ada@example.com");

  const record = useMemo(
    () =>
      new GdRecord(
        { name, email },
        {
          rules: {
            name: { required: true, minLength: 2 },
            email: { required: true, email: true },
          },
        }
      ),
    [name, email]
  );

  return (
    <div className="grid max-w-xl gap-3 sm:grid-cols-2">
      <Input
        label="Name"
        value={name}
        error={record.errors.name}
        onChange={(value) => setName(String(value))}
      />
      <Input
        label="Email"
        value={email}
        error={record.errors.email}
        onChange={(value) => setEmail(String(value))}
      />
      <div className="sm:col-span-2 rounded-lg border border-border bg-background p-3 font-mono text-[12px]">
        <p className="text-text-muted">isValid: <span className="text-foreground">{String(record.isValid)}</span></p>
        <p className="text-text-muted">isDirty: <span className="text-foreground">{String(record.isDirty)}</span></p>
        <p className="text-text-muted">changed: <span className="text-foreground">{record.getChangedKeys().join(", ") || "none"}</span></p>
      </div>
    </div>
  );
}

function ValidationDemo() {
  const [email, setEmail] = useState("ada@example.com");
  const error = runValidation(email, { required: true, email: true });

  return (
    <div className="max-w-md space-y-2">
      <Input
        label="Email"
        value={email}
        error={error ?? ""}
        onChange={(value) => setEmail(String(value))}
      />
      <p className="text-[12px] text-text-muted">
        runValidation returns {error ? "an error string" : "null"} for this value.
      </p>
    </div>
  );
}

function StringsDemo() {
  const [html, setHtml] = useState("<p>Hello <strong>GD3V</strong> Dev Kit</p>");
  const clean = stripHtml(html);
  const words = wordCount(html);
  const chars = charCount(html);

  return (
    <div className="grid max-w-2xl gap-3 md:grid-cols-2">
      <Input label="HTML input" value={html} onChange={(value) => setHtml(String(value))} />
      <div className="rounded-lg border border-border bg-background p-3 font-mono text-[12px]">
        <p className="text-text-muted">stripHtml:</p>
        <p className="text-foreground">{clean || "(empty)"}</p>
        <p className="mt-2 text-text-muted">wordCount: <span className="text-foreground">{words}</span></p>
        <p className="text-text-muted">charCount: <span className="text-foreground">{chars}</span></p>
      </div>
    </div>
  );
}

function ObjectsDemo() {
  const user = { profile: { email: "ada@example.com" } };
  const equal = deepEqual({ a: 1, b: [2, 3] }, { a: 1, b: [2, 3] });

  return (
    <div className="rounded-lg border border-border bg-background p-3 font-mono text-[12px] text-text-secondary">
      <p>getByPath(user, &quot;profile.email&quot;) = <span className="text-foreground">{String(getByPath(user, "profile.email"))}</span></p>
      <p className="mt-1">deepEqual(two identical objects) = <span className="text-docs-link">{String(equal)}</span></p>
      <p className="mt-1 text-text-muted">setByPath and removeByPath return new objects.</p>
    </div>
  );
}

const ITEMS = [
  { name: "@gd3v/ui", stars: 98 },
  { name: "@gd3v/hooks", stars: 84 },
  { name: "@gd3v/utils", stars: 91 },
  { name: "@gd3v/date", stars: 42 },
];

function CollectionsDemo() {
  const [term, setTerm] = useState("gd3v");
  const filtered = sortObject(filterDataset(ITEMS, "name", term, { match: "contain" }), "stars", "desc");

  return (
    <div className="max-w-md space-y-3">
      <Input label="Filter by name" value={term} onChange={(value) => setTerm(String(value))} />
      <ul className="divide-y divide-border border-y border-border">
        {filtered.map((item) => (
          <li key={item.name} className="flex items-center justify-between py-2 text-[12px]">
            <span className="text-foreground">{item.name}</span>
            <span className="font-mono text-docs-link">{item.stars}</span>
          </li>
        ))}
        {filtered.length === 0 ? <li className="py-3 text-[12px] text-text-secondary">No matches.</li> : null}
      </ul>
    </div>
  );
}

function DatesDemo() {
  const nextWeek = addToDate(new Date(), 7, "d");
  const friendly = easyFormatDate(nextWeek);

  return (
    <div className="rounded-lg border border-border bg-background p-3 font-mono text-[12px] text-text-secondary">
      <p>addToDate(now, 7, &quot;d&quot;) = <span className="text-foreground">{nextWeek}</span></p>
      <p className="mt-1">easyFormatDate(nextWeek) = <span className="text-docs-link">{friendly?.fullWithTime ?? "null"}</span></p>
    </div>
  );
}

function NumbersDemo() {
  const [amount, setAmount] = useState("24500");
  const [seconds, setSeconds] = useState("3725");
  const numericAmount = Number(amount) || 0;
  const numericSeconds = Number(seconds) || 0;

  return (
    <div className="grid max-w-2xl gap-3 sm:grid-cols-2">
      <div className="space-y-2">
        <Input label="Amount" type="number" value={amount} onChange={(value) => setAmount(String(value))} />
        <div className="rounded-lg border border-border bg-background p-3 font-mono text-[12px]">
          <p>formatMoney: <span className="text-foreground">{formatMoney(numericAmount, { abbreviate: true })}</span></p>
          <p>formatCount: <span className="text-docs-link">{String(formatCount(numericAmount))}</span></p>
        </div>
      </div>
      <div className="space-y-2">
        <Input label="Seconds" type="number" value={seconds} onChange={(value) => setSeconds(String(value))} />
        <div className="rounded-lg border border-border bg-background p-3 font-mono text-[12px]">
          <p>formatTime: <span className="text-foreground">{formatTime(numericSeconds, { useLabel: true })}</span></p>
          <p>clock style: <span className="text-docs-link">{formatTime(numericSeconds, { unit: "s" })}</span></p>
        </div>
      </div>
    </div>
  );
}

function ArraysDemo() {
  const source = [1, 2, 3, 4, 5, 6, 7, 8];
  const [rounds, setRounds] = useState<number[][]>(() => shuffleAndChunk(source, 2));

  return (
    <div className="space-y-3">
      <Button size="sm" variant="outline" onClick={() => setRounds(shuffleAndChunk(source, 2))}>
        Shuffle and chunk
      </Button>
      <div className="flex flex-wrap gap-2 font-mono text-[12px]">
        {rounds.map((round, index) => (
          <span key={index} className="rounded-md border border-border bg-background px-2.5 py-1.5 text-foreground">
            [{round.join(", ")}]
          </span>
        ))}
      </div>
    </div>
  );
}

function FilesDemo() {
  return (
    <div className="grid max-w-2xl gap-2 rounded-lg border border-border bg-background p-3 font-mono text-[12px] text-text-secondary">
      <p>formatFileSize(1536, {"{ unit: \"KB\" }"}) = <span className="text-foreground">{formatFileSize(1536, { unit: "KB" })}</span></p>
      <p>getFileTypeLabel(&quot;report.pdf?v=2&quot;) = <span className="text-docs-link">{getFileTypeLabel("report.pdf?v=2")}</span></p>
      <p>getFileTypeLabel(&quot;clip.mp4&quot;) = <span className="text-docs-link">{getFileTypeLabel("clip.mp4")}</span></p>
    </div>
  );
}

function ColorsDemo() {
  const [seed, setSeed] = useState("workspace-42");
  const color = generateColor(seed);

  return (
    <div className="max-w-md space-y-3">
      <Input label="Seed" value={seed} onChange={(value) => setSeed(String(value))} />
      <div className="flex items-center gap-3 rounded-lg border border-border bg-background p-3">
        <span className="h-8 w-8 rounded-md" style={{ backgroundColor: color }} aria-hidden="true" />
        <span className="font-mono text-[12px] text-foreground">{color}</span>
      </div>
    </div>
  );
}

function CryptoDemo() {
  const [values, setValues] = useState(() => ({
    id: createId(),
    token: uniqueChar(8),
    pin: randomNumbers(6),
  }));

  return (
    <div className="space-y-3">
      <div className="rounded-lg border border-border bg-background p-3 font-mono text-[12px] text-text-secondary">
        <p className="truncate">createId(): <span className="text-foreground">{values.id}</span></p>
        <p>uniqueChar(8): <span className="text-docs-link">{values.token}</span></p>
        <p>randomNumbers(6): <span className="text-docs-link">{values.pin}</span></p>
      </div>
      <Button
        size="sm"
        variant="outline"
        onClick={() => setValues({ id: createId(), token: uniqueChar(8), pin: randomNumbers(6) })}
      >
        Generate again
      </Button>
    </div>
  );
}

function BrowserDemo() {
  const [copied, setCopied] = useState(false);

  async function copy() {
    const ok = await copyToClipboard("npm i -g @gd3v/cli");
    setCopied(ok);
    if (ok) toast.success("Copied install command");
    else toast.error("Clipboard is not available");
  }

  return (
    <div className="space-y-3">
      <div className="rounded-lg border border-border bg-background p-3 font-mono text-[12px] text-text-secondary">
        <p>isBrowser(): <span className="text-foreground">{String(isBrowser())}</span></p>
        <p>copyToClipboard(&quot;npm i -g @gd3v/cli&quot;): <span className="text-docs-link">{copied ? "true" : "not run"}</span></p>
      </div>
      <Button size="sm" onClick={copy}>Copy install command</Button>
    </div>
  );
}

export const UTIL_DEMOS: Record<string, ComponentType> = {
  "utils-runtime": RuntimeDemo,
  "utils-record": RecordDemo,
  "utils-validation": ValidationDemo,
  "utils-strings": StringsDemo,
  "utils-objects": ObjectsDemo,
  "utils-collections": CollectionsDemo,
  "utils-dates": DatesDemo,
  "utils-numbers": NumbersDemo,
  "utils-arrays": ArraysDemo,
  "utils-files": FilesDemo,
  "utils-colors": ColorsDemo,
  "utils-crypto": CryptoDemo,
  "utils-browser": BrowserDemo,
};
