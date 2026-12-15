import type { ReactNode } from "react";

// 資料の1項目。小見出しと、その本文
export default function Topic({ label, children }: {
  label: string;       // 小見出し
  children: ReactNode; // 本文
}) {
  return (
    <div className="border-t border-black/10 py-[8.21vw] first:border-t-0 desktop:grid desktop:grid-cols-[11.46vw_1fr] desktop:gap-x-[2.5vw] desktop:py-[2.5vw]">
      {/* 小見出し */}
      <h4
        className="mb-[4.1vw] border-s-[length:max(1px,1.03vw)] border-black ps-[2.56vw] text-[4.1vw] leading-[1.4] font-bold
          desktop:mb-0 desktop:border-s-0 desktop:ps-[1.67vw] desktop:text-[length:inherit] desktop:leading-[inherit] desktop:font-semibold desktop:text-gray"
      >
        {label}
      </h4>

      {/* 本文 */}
      <div className="grid gap-[5.13vw] desktop:gap-[1.46vw]">{children}</div>
    </div>
  );
}
