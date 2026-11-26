import type { DocPage, SearchRecord } from "../types/docs";
import { PACKAGE_LABELS } from "./nav";
import { START_PAGES } from "./start";
import { GUIDE_PAGES } from "./guides";
import { CLI_PAGES } from "./cli";
import { UI_PAGES } from "./ui";
import { HOOKS_PAGES } from "./hooks";
import { UTILS_PAGES } from "./utils";

export const DOC_PAGES: DocPage[] = [
  ...START_PAGES,
  ...GUIDE_PAGES,
  ...CLI_PAGES,
  ...UI_PAGES,
  ...HOOKS_PAGES,
  ...UTILS_PAGES,
];

export const PAGE_MAP = new Map(DOC_PAGES.map((page) => [page.slug, page]));

export function pathFor(slug: string) {
  return slug === "" ? "/" : `/${slug}`;
}

export function getPage(slug: string) {
  return PAGE_MAP.get(slug);
}

export function getAdjacentPages(slug: string) {
  const index = DOC_PAGES.findIndex((page) => page.slug === slug);
  return {
    previous: index > 0 ? DOC_PAGES[index - 1] : null,
    next: index >= 0 && index < DOC_PAGES.length - 1 ? DOC_PAGES[index + 1] : null,
  };
}

function toSearchRecord(page: DocPage): SearchRecord {
  const keywordText = [...(page.keywords ?? []), page.group, page.title].join(" ");
  const exportsText = (page.exports ?? []).join(" ");

  return {
    slug: page.slug,
    title: page.title,
    packageId: page.packageId,
    packageLabel: PACKAGE_LABELS[page.packageId] ?? page.packageId,
    group: page.group,
    summary: page.summary,
    keywords: keywordText,
    keywordsText: keywordText,
    exportsText,
  };
}

export const SEARCH_RECORDS: SearchRecord[] = [
  {
    slug: "",
    title: "GD3V Dev Kit overview",
    packageId: "start",
    packageLabel: "Start here",
    group: "Getting started",
    summary:
      "Components and hooks for React and Next.js, utilities for Node and the browser, and a setup CLI. Start with the install guide or browse a package.",
    keywords: "overview home start install packages react next.js app router node server backend",
    keywordsText: "overview home start install packages react next.js app router node server backend",
    exportsText: "",
  },
  ...DOC_PAGES.map(toSearchRecord),
];
