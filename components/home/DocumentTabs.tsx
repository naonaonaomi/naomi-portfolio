// 制作資料をタブで切り替えて表示する

"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import type { DocumentPart, WorkDocument } from "@/lib/i18n/dictionaries/work-documents";

// 本文のひとかたまりを、種類に合わせた形で出す
function DocumentPartView({ part }: {
  part: DocumentPart;
}) {
  if (part.kind === "list") {
    return (
      <ul className="grid gap-[1.54vw] desktop:gap-[.42vw]">
        {part.items.map((item, index) => (
          <li
            key={index}
            className="relative ps-[4.1vw] before:absolute before:top-[.75em] before:left-[.51vw] before:h-[1.28vw] before:w-[1.28vw] before:rounded-full before:bg-gray
              desktop:ps-[1.04vw] desktop:before:left-[.1vw] desktop:before:h-[.31vw] desktop:before:w-[.31vw]"
          >
            {item}
          </li>
        ))}
      </ul>
    );
  }

  if (part.kind === "colors") {
    return (
      <ul className="grid grid-cols-2 gap-[3.08vw] desktop:grid-cols-4 desktop:gap-[1.04vw]">
        {part.items.map((item) => (
          <li
            key={item.code}
            className="overflow-hidden rounded-[2.05vw] border border-black/20 desktop:rounded-[.63vw]"
          >
            {/* 色見本 */}
            <span
              className="block h-[15.38vw] border-b border-black/20 desktop:h-[4.17vw]"
              style={{ backgroundColor: item.code }}
              aria-hidden="true"
            />
            <span className="block px-[3.08vw] py-[2.05vw] leading-[1.5] desktop:px-[.83vw] desktop:py-[.63vw]">
              <span className="block font-semibold tracking-[.04em]">{item.code}</span>
              <span className="block text-gray">{item.name}</span>
            </span>
          </li>
        ))}
      </ul>
    );
  }

  return <p className="whitespace-pre-line">{part.lines.join("\n")}</p>;
}

export default function DocumentTabs({ documents, label }: {
  documents: WorkDocument[];
  label: string; // 読み上げ用の名前
}) {
  const baseId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);

  const [current, setCurrent] = useState(0); // 表示中の資料の番号

  // 資料を切り替える。選んだタブを横スクロールの中央へ寄せ、読み進めていたら資料の先頭へ戻す
  function select(next: number) {
    const tabs = tabsRef.current;
    const tab = tabs?.querySelectorAll<HTMLButtonElement>("[role=tab]")[next];

    setCurrent(next);
    if (!tabs || !tab) return;

    tabs.scrollTo({ left: tab.offsetLeft - (tabs.clientWidth - tab.offsetWidth) / 2, behavior: "smooth" });

    const root = rootRef.current;
    if (root && root.getBoundingClientRect().top < tabs.getBoundingClientRect().top) root.scrollIntoView();
  }

  // 左右の矢印キーで、となりのタブに移る
  function moveByArrowKey(event: KeyboardEvent<HTMLDivElement>) {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (step === 0) return;

    event.preventDefault();
    const next = (current + step + documents.length) % documents.length;
    select(next);
    tabsRef.current?.querySelectorAll<HTMLButtonElement>("[role=tab]")[next]?.focus({ preventScroll: true });
  }

  if (documents.length === 0) return null;

  return (
    <div ref={rootRef}>
      {/* 資料名のタブ */}
      <div
        ref={tabsRef}
        className="sticky top-[calc(max(44px,14.36vw)+1px)] z-[1] -mx-[var(--gutter)] flex overflow-x-auto bg-white px-[var(--gutter)] [scrollbar-width:none]
          shadow-[inset_0_-1px_0_color-mix(in_srgb,var(--color-black)_20%,transparent)]
          desktop:static desktop:mx-0 desktop:px-0"
        role="tablist"
        aria-label={label}
        onKeyDown={moveByArrowKey}
      >
        {documents.map((file, index) => (
          <button
            key={index}
            id={`${baseId}-tab-${index}`}
            className="flex min-h-[44px] flex-none items-center border-b-[length:var(--line-2)] border-transparent px-[3.59vw] text-[3.59vw] whitespace-nowrap text-gray cursor-pointer
              transition-colors duration-200 hover:text-black motion-reduce:transition-none
              aria-selected:border-black aria-selected:bg-black/10 aria-selected:font-semibold aria-selected:text-black
              desktop:px-[1.25vw] desktop:text-[max(12px,.83vw)]"
            type="button"
            role="tab"
            tabIndex={index === current ? 0 : -1}
            aria-selected={index === current}
            aria-controls={`${baseId}-panel`}
            onClick={() => select(index)}
          >
            {file.name}
          </button>
        ))}
      </div>

      {/* 資料の中身 */}
      <div
        id={`${baseId}-panel`}
        className="border-b border-black/10 break-words"
        role="tabpanel"
        tabIndex={0}
        aria-labelledby={`${baseId}-tab-${current}`}
      >
        {documents[current].topics.map((topic, topicIndex) => (
          <div
            key={topicIndex}
            className="border-t border-black/10 py-[6.15vw] first:border-t-0 desktop:grid desktop:grid-cols-[11.46vw_1fr] desktop:gap-x-[1.67vw] desktop:py-[1.67vw]"
          >
            {/* 小見出し */}
            <h4
              className="mb-[3.08vw] border-s-[length:max(1px,1.03vw)] border-black ps-[2.56vw] text-[4.1vw] leading-[1.4] font-bold
                desktop:mb-0 desktop:border-s-0 desktop:ps-[1.25vw] desktop:text-[length:inherit] desktop:leading-[inherit] desktop:font-semibold desktop:text-gray"
            >
              {topic.label}
            </h4>

            {/* 本文 */}
            <div className="grid gap-[3.59vw] desktop:gap-[1.04vw]">
              {topic.parts.map((part, partIndex) => (
                <DocumentPartView
                  key={partIndex}
                  part={part}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
