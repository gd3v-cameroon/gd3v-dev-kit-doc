import { Link } from "react-router-dom";

export function BrandMark({ size = 28 }: { size?: number }) {
  return <img width={size} height={size} src="/gd3v-logo.png" alt="" />;
}

export function Brand() {
  return (
    <Link
      to="/"
      className="flex min-h-11 items-center gap-2 rounded-lg pr-2 text-foreground no-underline"
      aria-label="GD3V Dev Kit home"
    >
      <BrandMark />
      <span className="flex items-baseline gap-2">
        <span className="text-[15px] font-semibold tracking-tight">GD3V</span>
        <span className="hidden text-[13px] font-medium text-text-muted sm:inline">
          Dev Kit
        </span>
      </span>
      <span className="hidden font-mono text-[11px] text-text-muted lg:inline">
        v0.1.0
      </span>
    </Link>
  );
}
