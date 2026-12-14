import { useId, type ReactNode } from "react";

// 見出し付きの枠。注意書きと作品解説で共通して使う
export default function NoteBox({ title, children }: {
  title: string;       // 枠の上に出す見出し
  children: ReactNode; // 枠の中身
}) {
  const titleId = useId();

  return (
    <section aria-labelledby={titleId}>
      {/* 見出し */}
      <h3
        id={titleId}
        className="relative -mb-px flex min-h-[44px] w-fit items-center border border-black/20 border-b-white bg-white px-[6.15vw] text-[3.85vw] font-semibold
          desktop:px-[2.08vw] desktop:text-[max(13px,1.04vw)]"
      >
        {title}
      </h3>

      {/* 中身 */}
      <div className="border border-black/20 bg-white p-[6.15vw] text-[3.85vw] leading-[1.9] desktop:p-[2.5vw] desktop:text-[max(13px,1.04vw)]">
        {children}
      </div>
    </section>
  );
}
