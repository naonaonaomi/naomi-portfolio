import { useId, type ReactNode } from "react";

// 見出し付きの枠。注意書きと作品解説で共通して使う
export default function NoteBox({ title, children }: {
  title: string;       // 枠線の上に重ねて出す見出し
  children: ReactNode; // 枠の中身
}) {
  const titleId = useId();

  return (
    <section
      className="relative rounded-[2.05vw] border border-black/20 px-[5.13vw] pt-[7.18vw] pb-[5.13vw] text-[3.59vw] leading-[1.8]
        desktop:rounded-[.63vw] desktop:px-[1.67vw] desktop:pt-[2.29vw] desktop:pb-[1.67vw] desktop:text-[max(12px,.83vw)]"
      aria-labelledby={titleId}
    >
      {/* 見出し */}
      <h3
        id={titleId}
        className="absolute top-0 left-[3.08vw] -translate-y-1/2 bg-white px-[2.05vw] text-[3.33vw] leading-none font-semibold tracking-[.08em]
          desktop:left-[1.04vw] desktop:px-[.63vw] desktop:text-[max(12px,.83vw)]"
      >
        {title}
      </h3>

      {children}
    </section>
  );
}
