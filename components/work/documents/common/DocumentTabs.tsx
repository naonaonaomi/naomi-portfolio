// 制作資料をタブで切り替えて表示する

"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

export default function DocumentTabs({ tabs, label }: {
  tabs: { name: string; content: ReactNode }[]; // タブの名前と、その中身
  label: string;                                // 読み上げ用の名前
}) {
  const baseId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);

  const [current, setCurrent] = useState(0); // 表示中の資料の番号

  // 資料を切り替える。選んだタブを横スクロールの中央へ寄せ、読み進めていたら資料の先頭へ戻す
  function select(next: number) {
    const list = tabsRef.current;
    const tab = list?.querySelectorAll<HTMLButtonElement>("[role=tab]")[next];

    setCurrent(next);
    if (!list || !tab) return;

    list.scrollTo({ left: tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2, behavior: "smooth" });

    const root = rootRef.current;
    if (root && root.getBoundingClientRect().top < list.getBoundingClientRect().top) root.scrollIntoView();
  }

  // 左右の矢印キーで、となりのタブに移る
  function moveByArrowKey(event: KeyboardEvent<HTMLDivElement>) {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (step === 0) return;

    event.preventDefault();
    const next = (current + step + tabs.length) % tabs.length;
    select(next);
    tabsRef.current?.querySelectorAll<HTMLButtonElement>("[role=tab]")[next]?.focus({ preventScroll: true });
  }

  if (tabs.length === 0) return null;

  return (
    <div ref={rootRef}>
      {/* 資料名のタブ */}
      <div
        ref={tabsRef}
        className="sticky top-[calc(var(--header-height-scrolled)+1px)] z-[1] -mx-[var(--gutter)] flex overflow-x-auto bg-gray-1 px-[var(--gutter)] [scrollbar-width:none]
          shadow-[inset_0_-1px_0_color-mix(in_srgb,var(--color-black)_20%,transparent)]
          desktop:mx-0 desktop:px-0"
        role="tablist"
        aria-label={label}
        onKeyDown={moveByArrowKey}
      >
        {tabs.map((tab, index) => (
          <button
            key={index}
            id={`${baseId}-tab-${index}`}
            className="flex min-h-[44px] flex-none items-center border-b-[length:var(--line-2)] border-transparent px-[4.1vw] text-[3.59vw] whitespace-nowrap text-cyan cursor-pointer
              transition-colors duration-200 aria-[selected=false]:hover:bg-cyan/10 motion-reduce:transition-none
              aria-selected:border-cyan aria-selected:bg-cyan aria-selected:font-semibold aria-selected:text-white
              desktop:px-[1.67vw] desktop:text-[max(14px,.94vw)]"
            type="button"
            role="tab"
            tabIndex={index === current ? 0 : -1}
            aria-selected={index === current}
            aria-controls={`${baseId}-panel`}
            onClick={() => select(index)}
          >
            {tab.name}
          </button>
        ))}
      </div>

      {/* 資料の中身 */}
      <div
        id={`${baseId}-panel`}
        className="-mx-[var(--gutter)] border-b border-black/10 bg-white px-[var(--gutter)] break-words desktop:mx-0 desktop:px-[1.67vw]"
        role="tabpanel"
        tabIndex={0}
        aria-labelledby={`${baseId}-tab-${current}`}
      >
        {tabs[current].content}
      </div>
    </div>
  );
}
