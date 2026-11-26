import type {
  CodeExample,
  DemoRef,
  DocCallout,
  DocPage,
  DocSection,
  Environment,
  LinkItem,
  PackageId,
  StepItem,
  ApiGroup,
} from "../types/docs";

interface DocConfig {
  slug: string;
  title: string;
  packageId: PackageId;
  group: string;
  summary: string;
  environment?: Environment;
  keywords?: string[];
  exports?: string[];
  what?: string[];
  when?: string[];
  usage?: CodeExample[];
  demos?: DemoRef[];
  api?: ApiGroup[];
  notes?: DocCallout[];
  extraSections?: DocSection[];
  related?: string[];
}

export function defineDoc(config: DocConfig): DocPage {
  const sections: DocSection[] = [];

  if (config.what?.length || config.when?.length) {
    sections.push({
      id: "overview",
      title: "Overview",
      blocks: [
        ...(config.what?.length ? [{ type: "prose" as const, paragraphs: config.what }] : []),
        ...(config.when?.length
          ? [{ type: "bullets" as const, items: config.when }]
          : []),
      ],
    });
  }

  if (config.usage?.length) {
    sections.push({
      id: "usage",
      title: "Usage",
      blocks: config.usage.map((example) => ({ type: "code" as const, ...example })),
    });
  }

  if (config.demos?.length) {
    sections.push({
      id: "live-example",
      title: "Live example",
      blocks: config.demos.map((demo) => ({ type: "demo" as const, ...demo })),
    });
  }

  if (config.extraSections?.length) {
    sections.push(...config.extraSections);
  }

  if (config.api?.length) {
    sections.push({
      id: "api",
      title: "API reference",
      blocks: config.api.map((group) => ({ type: "api" as const, ...group })),
    });
  }

  if (config.notes?.length) {
    sections.push({
      id: "notes",
      title: "Notes and edge cases",
      blocks: config.notes.map((callout) => ({ type: "callout" as const, ...callout })),
    });
  }

  return {
    slug: config.slug,
    title: config.title,
    packageId: config.packageId,
    group: config.group,
    summary: config.summary,
    environment: config.environment,
    keywords: config.keywords,
    exports: config.exports,
    sections,
    related: config.related,
  };
}

interface GuideConfig {
  slug: string;
  title: string;
  group?: string;
  summary: string;
  environment?: Environment;
  keywords?: string[];
  sections: DocSection[];
  related?: string[];
}

export function defineGuide(config: GuideConfig): DocPage {
  return {
    slug: config.slug,
    title: config.title,
    packageId: "guides",
    group: config.group ?? "Guides",
    summary: config.summary,
    environment: config.environment,
    keywords: config.keywords,
    sections: config.sections,
    related: config.related,
  };
}

export function overview(items: string[]): DocSection {
  return {
    id: "overview",
    title: "Overview",
    blocks: [{ type: "prose", paragraphs: items }],
  };
}

export function bulletsSection(id: string, title: string, items: string[]): DocSection {
  return { id, title, blocks: [{ type: "bullets", items }] };
}

export function stepsSection(id: string, title: string, items: StepItem[]): DocSection {
  return { id, title, blocks: [{ type: "steps", items }] };
}

export function codeSection(id: string, title: string, examples: CodeExample[]): DocSection {
  return { id, title, blocks: examples.map((example) => ({ type: "code", ...example })) };
}

export function demoSection(id: string, title: string, demos: DemoRef[]): DocSection {
  return { id, title, blocks: demos.map((demo) => ({ type: "demo", ...demo })) };
}

export function apiSection(id: string, title: string, groups: ApiGroup[]): DocSection {
  return { id, title, blocks: groups.map((group) => ({ type: "api", ...group })) };
}

export function calloutSection(id: string, title: string, items: DocCallout[]): DocSection {
  return { id, title, blocks: items.map((item) => ({ type: "callout", ...item })) };
}

export function linksSection(id: string, title: string, items: LinkItem[]): DocSection {
  return { id, title, blocks: [{ type: "links", items }] };
}
