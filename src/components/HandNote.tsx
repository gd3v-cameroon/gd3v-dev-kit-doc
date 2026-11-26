import type { ReactNode } from "react";

type ArrowDirection = "down-left" | "down-right" | "left" | "right";

const ARROW_PATHS: Record<ArrowDirection, string[]> = {
  "down-left": [
    "M58 5C54 17 48 12 43 25c-5 13-10 9-15 21-3 7-7 10-12 13",
    "M16 59 29 56M16 59l7-11",
  ],
  "down-right": [
    "M7 5c4 12 10 7 15 20 5 13 10 9 15 21 3 7 7 10 12 13",
    "M49 59 36 56M49 59l-7-11",
  ],
  left: ["M57 18c-13 0-9 7-22 7H9", "M9 25l11-7M9 25l11 7"],
  right: ["M7 18c13 0 9 7 22 7h26", "M55 25 44 18M55 25 44 32"],
};

export function WobblyArrow({
  direction = "down-left",
  className = "",
  width = 64,
  height = 64,
}: {
  direction?: ArrowDirection;
  className?: string;
  width?: number;
  height?: number;
}) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {ARROW_PATHS[direction].map((path, index) => (
        <path
          key={path}
          d={path}
          stroke="currentColor"
          strokeWidth={index === 0 ? 1.7 : 1.6}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
    </svg>
  );
}

export function HandNote({
  children,
  arrow,
  className = "",
  arrowClassName = "",
}: {
  children: ReactNode;
  arrow?: ArrowDirection;
  className?: string;
  arrowClassName?: string;
}) {
  return (
    <span className={`docs-hand inline-flex flex-col text-[19px] leading-tight ${className}`}>
      <span className="-rotate-[3.5deg]">{children}</span>
      {arrow ? (
        <WobblyArrow direction={arrow} className={`mt-0.5 ${arrowClassName}`} />
      ) : null}
    </span>
  );
}
