export type PackageId = "start" | "ui" | "hooks" | "utils" | "cli" | "guides";

export type Environment =
  | "Client and SSR"
  | "Browser only"
  | "Universal (Node and browser)"
  | "Node.js 20+";

export interface ApiRow {
  name: string;
  type: string;
  defaultValue?: string;
  required?: boolean;
  description: string;
}

export interface ApiGroup {
  title: string;
  subtitle?: string;
  rows: ApiRow[];
}

export interface DocCallout {
  tone: "note" | "tip" | "warning";
  title: string;
  body: string;
}

export interface CodeExample {
  title?: string;
  description?: string;
  language?: string;
  code: string;
}

export interface DemoRef {
  key: string;
  title?: string;
  note?: string;
}

export interface StepItem {
  title: string;
  body?: string;
}

export interface LinkItem {
  label: string;
  to: string;
  description?: string;
}

export type DocBlock =
  | { type: "prose"; paragraphs: string[] }
  | { type: "bullets"; items: string[] }
  | { type: "steps"; items: StepItem[] }
  | ({ type: "code" } & CodeExample)
  | ({ type: "demo" } & DemoRef)
  | ({ type: "api" } & ApiGroup)
  | ({ type: "callout" } & DocCallout)
  | { type: "links"; items: LinkItem[] };

export interface DocSection {
  id: string;
  title: string;
  blocks: DocBlock[];
}

export interface DocPage {
  slug: string;
  title: string;
  packageId: PackageId;
  group: string;
  summary: string;
  environment?: Environment;
  keywords?: string[];
  exports?: string[];
  sections: DocSection[];
  related?: string[];
}

export interface SearchRecord {
  slug: string;
  title: string;
  packageId: PackageId;
  packageLabel: string;
  group: string;
  summary: string;
  keywords: string;
  keywordsText: string;
  exportsText: string;
}

export interface NavItem {
  label: string;
  to: string;
  keywords?: string;
}

export interface NavGroup {
  id: string;
  label: string;
  items: NavItem[];
  defaultOpen?: boolean;
}
