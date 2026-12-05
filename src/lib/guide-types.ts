export type GuideParagraphBlock = {
  type: "paragraph";
  text: string;
};

export type GuideHeadingBlock = {
  type: "heading";
  text: string;
};

export type GuideListBlock = {
  type: "list";
  ordered?: boolean;
  items: string[];
};

export type GuideTableBlock = {
  type: "table";
  caption: string;
  headers: string[];
  rows: string[][];
};

export type GuideNoteBlock = {
  type: "note";
  title?: string;
  text: string;
};

export type GuideFaqItem = {
  question: string;
  answer: string;
};

export type GuideFaqBlock = {
  type: "faq";
  items: GuideFaqItem[];
};

export type GuideBlock =
  | GuideParagraphBlock
  | GuideHeadingBlock
  | GuideListBlock
  | GuideTableBlock
  | GuideNoteBlock
  | GuideFaqBlock;

export type GuideSection = {
  heading: string;
  paragraphs?: string[];
  blocks?: GuideBlock[];
};

export type Guide = {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  /** YYYY-MM-DD. Visible en la guía y dateModified del Article. */
  updated: string;
  intro: string;
  sections: GuideSection[];
  sources: { label: string; href: string }[];
};

export function collectGuideFaqs(sections: GuideSection[]): GuideFaqItem[] {
  const items: GuideFaqItem[] = [];
  for (const section of sections) {
    for (const block of section.blocks ?? []) {
      if (block.type === "faq") items.push(...block.items);
    }
  }
  return items;
}

const MONTHS_ES = [
  "enero",
  "febrero",
  "marzo",
  "abril",
  "mayo",
  "junio",
  "julio",
  "agosto",
  "septiembre",
  "octubre",
  "noviembre",
  "diciembre",
] as const;

export function formatGuideUpdated(isoDate: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  if (!match) return isoDate;
  const month = MONTHS_ES[Number(match[2]) - 1];
  if (!month) return isoDate;
  return `${Number(match[3])} de ${month} de ${match[1]}`;
}
