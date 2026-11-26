import type { ComponentType } from "react";
import { UI_DEMOS } from "./ui";
import { HOOK_DEMOS } from "./hooks";
import { UTIL_DEMOS } from "./utils";
import { GUIDE_DEMOS } from "./guides";

const REGISTRY: Record<string, ComponentType> = {
  ...UI_DEMOS,
  ...HOOK_DEMOS,
  ...UTIL_DEMOS,
  ...GUIDE_DEMOS,
};

export function DemoRenderer({ demoKey }: { demoKey: string }) {
  const Demo = REGISTRY[demoKey];

  if (!Demo) {
    return (
      <p className="text-[13px] text-text-secondary">
        This example is described in the code block.
      </p>
    );
  }

  return <Demo />;
}
