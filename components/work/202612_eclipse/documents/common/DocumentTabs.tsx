// 制作資料をタブで切り替えて表示する。スマホでは横スワイプでも切り替わる

"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode, type TouchEvent } from "react";

// スワイプと見なす横の移動量。画面の幅に対する割合
const swipeRatio = .15;

// PC表示になる画面の幅
const desktopQuery = "(min-width: 761px)";

export default function DocumentTabs({ tabs, label }: {
  tabs: { name: string; content: ReactNode }[]; // タブの名前と、その中身
  label: string;                                // 読み上げ用の名前
}) {
  const baseId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);

  const touchStart = useRef<{ x: number; y: number } | null>(null); // 指を置いた位置

  const [current, setCurrent] = useState(0);     // 表示中の資料の番号
  const [slideFrom, setSlideFrom] = useState(0); // 資料が入ってくる向き。1 は右、-1 は左、0 は動かさない

  // 資料を切り替える。選んだタブを横スクロールの中央へ寄せ、読み進めていたら資料の先頭へ戻す
  function select(next: number) {
    const list = tabsRef.current;
    const tab = list?.querySelectorAll<HTMLButtonElement>("[role=tab]")[next];

    if (next !== current) setSlideFrom(next > current ? 1 : -1);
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

  // 指を置いた位置を覚える。2本指の操作は対象外
  function startSwipe(event: TouchEvent<HTMLDivElement>) {
    const [touch] = Array.from(event.touches);
    touchStart.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
  }

  // スマホで横にスワイプしたら、となりの資料に切り替える。文字を選択中のときと、端の資料では何もしない
  function endSwipe(event: TouchEvent<HTMLDivElement>) {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start || window.matchMedia(desktopQuery).matches || window.getSelection()?.isCollapsed === false) return;

    const [touch] = Array.from(event.changedTouches);
    const moveX = touch.clientX - start.x;
    const moveY = touch.clientY - start.y;
    if (Math.abs(moveX) < window.innerWidth * swipeRatio || Math.abs(moveX) < Math.abs(moveY) * 2) return;

    const next = current + (moveX < 0 ? 1 : -1);
    if (next >= 0 && next < tabs.length) select(next);
  }

  if (tabs.length === 0) return null;

  return (
    <div ref={rootRef}>
      {/* 資料名のタブ */}
      <div
        ref={tabsRef}
        className="sticky top-[calc(var(--header-height-scrolled)-1px)] z-[1] -mx-[var(--gutter)] flex overflow-x-auto bg-gray-1 px-[var(--gutter)] [scrollbar-width:none]
          shadow-[inset_0_-1px_0_color-mix(in_srgb,var(--color-black)_20%,transparent)]
          desktop:top-0 desktop:mx-0 desktop:px-0"
        role="tablist"
        aria-label={label}
        onKeyDown={moveByArrowKey}
      >
        {tabs.map((tab, index) => (
          <button
            key={index}
            id={`${baseId}-tab-${index}`}
            className="flex min-h-[44px] flex-none items-center rounded-t-[5.13vw] px-[5.13vw] py-[4.1vw] text-[3.59vw] leading-[1] whitespace-nowrap text-cyan cursor-pointer
              transition-colors duration-200 aria-[selected=false]:hover:bg-cyan/10 motion-reduce:transition-none
              aria-selected:bg-cyan aria-selected:font-semibold aria-selected:text-white
              desktop:rounded-t-[1.67vw] desktop:px-[1.67vw] desktop:py-[1.25vw] desktop:text-[.94vw]"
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
        className="-mx-[var(--gutter)] touch-pan-y touch-pinch-zoom overflow-x-clip border-b border-black/10 bg-white px-[var(--gutter)] break-words desktop:mx-0 desktop:px-[1.67vw]"
        role="tabpanel"
        tabIndex={0}
        aria-labelledby={`${baseId}-tab-${current}`}
        onTouchStart={startSwipe}
        onTouchEnd={endSwipe}
      >
        {/* 切り替えのたびに横から入ってくる中身 */}
        <div
          key={current}
          className={`motion-reduce:animate-none ${slideFrom === 0 ? "" : "animate-[slide-in_.3s_var(--ease)]"}
            ${slideFrom < 0 ? "[--slide-from:-6.15vw] desktop:[--slide-from:-1.25vw]" : "[--slide-from:6.15vw] desktop:[--slide-from:1.25vw]"}`}
        >
          {tabs[current].content}
        </div>
      </div>
    </div>
  );
}
