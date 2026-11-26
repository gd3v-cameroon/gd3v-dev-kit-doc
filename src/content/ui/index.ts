import type { DocPage } from "../../types/docs";
import { UI_OVERVIEW_PAGES } from "./overview";
import { UI_ACTION_PAGES } from "./actions";
import { UI_DISPLAY_PAGES } from "./display";
import { UI_FORM_PAGES } from "./forms";
import { UI_DATA_PAGES } from "./data";

export const UI_PAGES: DocPage[] = [
  ...UI_OVERVIEW_PAGES,
  ...UI_ACTION_PAGES,
  ...UI_DISPLAY_PAGES,
  ...UI_FORM_PAGES,
  ...UI_DATA_PAGES,
];
