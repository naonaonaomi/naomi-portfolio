// txt ファイルをタブで切り替えて表示する

"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import type { WorkDocument } from "@/lib/utils/documents";

export default function DocumentTabs({ documents, label }: {
  documents: WorkDocument[];
  label: string; // 読み上げ用の名前
}) {
  const baseId = useId();
  const tabsRef = useRef<HTMLDivElement>(null);

  const [current, setCurrent] = useState(0); // 表示中のファイルの番号

  // 左右の矢印キーで、となりのタブに移る
  function moveByArrowKey(event: KeyboardEvent<HTMLDivElement>) {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (step === 0) return;

    event.preventDefault();
    const next = (current + step + documents.length) % documents.length;
    setCurrent(next);
    tabsRef.current?.querySelectorAll<HTMLButtonElement>("[role=tab]")[next]?.focus();
  }

  if (documents.length === 0) return null;

  return (
    <div>
      {/* ファイル名のタブ */}
      <div
        ref={tabsRef}
        className="flex flex-wrap gap-[2.05vw] desktop:gap-[.63vw]"
        role="tablist"
        aria-label={label}
        onKeyDown={moveByArrowKey}
      >
        {documents.map((file, index) => (
          <button
            key={index}
            id={`${baseId}-tab-${index}`}
            className="flex min-h-[44px] flex-none items-center rounded-full border border-black/20 px-[4.1vw] text-[3.08vw] text-gray cursor-pointer
              transition-colors duration-200 hover:border-black hover:text-black motion-reduce:transition-none
              aria-selected:border-black aria-selected:bg-black aria-selected:font-semibold aria-selected:text-white
              desktop:px-[1.25vw] desktop:text-[max(11px,.73vw)]"
            type="button"
            role="tab"
            tabIndex={index === current ? 0 : -1}
            aria-selected={index === current}
            aria-controls={`${baseId}-panel`}
            onClick={() => setCurrent(index)}
          >
            {file.name}
          </button>
        ))}
      </div>

      {/* ファイルの中身 */}
      <div
        id={`${baseId}-panel`}
        className="mt-[5.13vw] max-h-[102.56vw] overflow-y-auto border-t border-black/20 pt-[5.13vw] whitespace-pre-wrap break-words
          desktop:mt-[1.67vw] desktop:max-h-[26.04vw] desktop:pt-[1.67vw]"
        role="tabpanel"
        tabIndex={0}
        aria-labelledby={`${baseId}-tab-${current}`}
      >
        {documents[current].body}
      </div>
    </div>
  );
}
