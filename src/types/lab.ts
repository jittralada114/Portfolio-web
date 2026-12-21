import type { LocalizedText } from "./i18n";

export interface LabItem {
  id: string;
  slug: string;
  title: LocalizedText;
  description: LocalizedText;
  category: string;
  tags: string[];
  notes: LocalizedText;
}
