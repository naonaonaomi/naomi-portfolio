// 作品解説を切り替えて読むタブ

"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { FaGithub } from "react-icons/fa";

export default function WorkNotes({ notes, facts }: {
  notes: { term: string; body: string }[];  // タブの名前と解説
  facts: { term: string; value: string; href?: string }[]; // 最初のタブに出す制作情報。href があればリンクにする
}) {
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const [active, setActive] = useState(0);

  // 左右の矢印キーで隣のタブへ移る
  function moveByKey(event: KeyboardEvent<HTMLButtonElement>) {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (step === 0) return;

    event.preventDefault();

    const next = (active + step + notes.length) % notes.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  }

  return (
    <div className="mt-[12.31vw] desktop:mt-[5vw]">
      {/* タブ */}
      <div
        className="relative -mb-px flex gap-[1.03vw] desktop:gap-[.31vw]"
        role="tablist"
      >
        {notes.map((note, index) => (
          <button
            key={note.term}
            ref={(element) => {
              tabRefs.current[index] = element;
            }}
            id={`work-tab-${index}`}
            className="min-h-[44px] cursor-pointer border border-black/20 border-b-white bg-gray/10 px-[6.15vw] text-[3.85vw] font-semibold text-gray
              hover:text-black aria-selected:bg-yellow aria-selected:text-black
              desktop:px-[2.08vw] desktop:text-[max(13px,1.04vw)]"
            type="button"
            role="tab"
            tabIndex={index === active ? 0 : -1}
            aria-selected={index === active}
            aria-controls={`work-panel-${index}`}
            onClick={() => setActive(index)}
            onKeyDown={moveByKey}
          >
            {note.term}
          </button>
        ))}
      </div>

      {/* 解説 */}
      {notes.map((note, index) => (
        <div
          key={note.term}
          id={`work-panel-${index}`}
          className="border border-black/20 bg-white p-[6.15vw] text-[3.85vw] leading-[1.9] desktop:p-[2.5vw] desktop:text-[max(13px,1.04vw)]"
          role="tabpanel"
          aria-labelledby={`work-tab-${index}`}
          hidden={index !== active}
        >
          {index === 0 ? (
            <dl className="grid gap-[2.05vw] desktop:gap-[.63vw]">
              {facts.map((fact) => (
                <div
                  key={fact.term}
                  className="flex gap-[4.1vw] text-[3.59vw] leading-[1.6] desktop:gap-[1.25vw] desktop:text-[1.04vw]"
                >
                  <dt className="w-[22.56vw] flex-none text-gray desktop:w-[6.25vw]">{fact.term}</dt>
                  <dd className="min-w-0 break-words">
                    {fact.href ? (
                      <a
                        className="inline-flex items-center gap-[2.05vw] underline underline-offset-[.3em] hover:text-gray desktop:gap-[.52vw]"
                        href={fact.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <FaGithub
                          className="h-[4.62vw] w-[4.62vw] flex-none desktop:h-[1.25vw] desktop:w-[1.25vw]"
                          aria-hidden="true"
                        />
                        {fact.value}
                      </a>
                    ) : fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          ) : (
            <p>{note.body}</p>
          )}
        </div>
      ))}
    </div>
  );
}
