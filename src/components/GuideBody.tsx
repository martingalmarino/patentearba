import { useId } from "react";
import { LinkedText } from "@/components/LinkedText";
import type { GuideBlock, GuideSection } from "@/lib/guide-types";

type LinkContext = {
  currentSlug: string;
  used: Set<string>;
};

export function GuideBody({
  sections,
  currentSlug,
  used,
}: {
  sections: GuideSection[];
} & LinkContext) {
  return (
    <>
      {sections.map((section) => (
        <section key={section.heading} className="mt-10">
          <h2 className="heading">{section.heading}</h2>
          {section.paragraphs?.map((paragraph, index) => (
            <GuideParagraph
              key={`p-${index}`}
              text={paragraph}
              currentSlug={currentSlug}
              used={used}
            />
          ))}
          {section.blocks?.map((block, index) => (
            <GuideBlockView
              key={`b-${index}`}
              block={block}
              currentSlug={currentSlug}
              used={used}
            />
          ))}
        </section>
      ))}
    </>
  );
}

function GuideParagraph({
  text,
  currentSlug,
  used,
}: { text: string } & LinkContext) {
  return (
    <p className="mt-4 leading-relaxed text-ink-soft">
      <LinkedText text={text} currentSlug={currentSlug} used={used} />
    </p>
  );
}

function GuideBlockView({
  block,
  currentSlug,
  used,
}: { block: GuideBlock } & LinkContext) {
  switch (block.type) {
    case "paragraph":
      return (
        <GuideParagraph
          text={block.text}
          currentSlug={currentSlug}
          used={used}
        />
      );
    case "heading":
      return (
        <h3 className="mt-6 text-lg font-semibold tracking-tight text-ink">
          {block.text}
        </h3>
      );
    case "list":
      return (
        <GuideList
          ordered={block.ordered === true}
          items={block.items}
          currentSlug={currentSlug}
          used={used}
        />
      );
    case "table":
      return (
        <GuideTable
          caption={block.caption}
          headers={block.headers}
          rows={block.rows}
          currentSlug={currentSlug}
          used={used}
        />
      );
    case "note":
      return (
        <aside
          role="note"
          className="mt-4 border-l-4 border-accent bg-accent-soft px-4 py-3 text-ink-soft"
        >
          {block.title ? (
            <p className="text-sm font-semibold text-ink">{block.title}</p>
          ) : null}
          <p className={block.title ? "mt-1 leading-relaxed" : "leading-relaxed"}>
            <LinkedText text={block.text} currentSlug={currentSlug} used={used} />
          </p>
        </aside>
      );
    case "faq":
      return (
        <dl className="mt-4 divide-y border-y border-line">
          {block.items.map((item, index) => (
            <div key={index} className="py-5">
              <dt className="font-medium text-ink">{item.question}</dt>
              <dd className="mt-2 leading-relaxed text-ink-soft"><LinkedText text={item.answer} currentSlug={currentSlug} used={used} /></dd>
            </div>
          ))}
        </dl>
      );
    default: {
      const exhaustive: never = block;
      return exhaustive;
    }
  }
}

function GuideList({
  ordered,
  items,
  currentSlug,
  used,
}: {
  ordered: boolean;
  items: string[];
} & LinkContext) {
  const ListTag = ordered ? "ol" : "ul";
  return (
    <ListTag
      className={`mt-4 space-y-2 pl-5 leading-relaxed text-ink-soft marker:text-accent ${ordered ? "list-decimal" : "list-disc"}`}
    >
      {items.map((item, index) => (
        <li key={index}>
          <LinkedText text={item} currentSlug={currentSlug} used={used} />
        </li>
      ))}
    </ListTag>
  );
}

function GuideTable({
  caption,
  headers,
  rows,
  currentSlug,
  used,
}: {
  caption: string;
  headers: string[];
  rows: string[][];
} & LinkContext) {
  const captionId = useId();
  return (
    <figure className="mt-4">
      <figcaption className="mb-2 text-sm font-semibold text-ink">
        {caption}
      </figcaption>
      <div
        className="max-w-full overflow-x-auto overscroll-x-contain"
        tabIndex={0}
        role="region"
        aria-labelledby={captionId}
      >
        <table className="w-full min-w-[32rem] border-collapse border border-line text-left text-sm md:min-w-full">
          <caption id={captionId} className="sr-only">
            {caption}
          </caption>
          <thead>
            <tr className="bg-accent-soft">
              {headers.map((header, index) => (
                <th
                  key={index}
                  scope="col"
                  className="border-b border-line px-3 py-2 font-semibold text-ink"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {headers.map((_, cellIndex) => (
                  <td
                    key={cellIndex}
                    className="border-b border-line px-3 py-2 align-top text-ink-soft tabular-nums"
                  >
                    <LinkedText
                      text={row[cellIndex] ?? ""}
                      currentSlug={currentSlug}
                      used={used}
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}
