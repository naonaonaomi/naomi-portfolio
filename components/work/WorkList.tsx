import Link from "next/link";
import Notices from "@/components/work/common/Notices";
import Screenshot from "@/components/work/common/Screenshot";
import { eclipsePath, eclipseUrl } from "@/lib/site";
import eclipse from "@/lib/content/202612_eclipse/eclipse";
import works from "@/lib/content/works";

// 自主制作サイトの一覧。サムネイルを押すと作品のサイトを開く。下にタイトル、リンク、注意書きを出す
export default function WorkList() {
  return (
    <section
      id="works"
      className="px-[var(--gutter)] pt-[22.56vw] pb-[24.62vw] desktop:pt-[8.54vw] desktop:pb-[9.38vw]"
    >
      <h2 className="text-[4.62vw] leading-[1.6] font-semibold tracking-[.06em] uppercase desktop:text-[1.67vw] desktop:tracking-[.14em]">{works.heading}</h2>

      <ul className="mt-[8.21vw] grid gap-[8.21vw] desktop:mt-[3.33vw] desktop:grid-cols-3 desktop:gap-[2.5vw]">
        {/* ECLIPSE */}
        <li>
          <Screenshot
            href={eclipseUrl}
            title={eclipse.title}
            visit={eclipse.visit}
            sizes="(min-width: 761px) 22vw, 90vw"
          />

          {/* タイトルとリンク */}
          <div className="mt-[1.03vw] flex items-center justify-between gap-[3.08vw] px-[1.03vw] desktop:mt-[.21vw] desktop:gap-[.83vw] desktop:px-[.26vw]">
            <h3 className="text-[3.59vw] leading-[1.6] font-semibold tracking-[.06em] desktop:text-[.94vw]">
              <Link
                className="flex min-h-[44px] items-center transition-opacity duration-200 hover:opacity-80 motion-reduce:transition-none"
                href={eclipsePath}
              >
                {eclipse.shortTitle}
              </Link>
            </h3>

            {/* 詳細ページへのボタン */}
            <Link
              className="group flex min-h-[44px] flex-none items-center"
              href={eclipsePath}
              aria-label={`${eclipse.shortTitle} — ${works.detail}`}
            >
              <span
                className="rounded-full border border-black/20 px-[3.59vw] py-[.51vw] text-[3.08vw] leading-[1.6] font-semibold
                  transition-[background-color,border-color] duration-200 group-hover:border-cyan group-hover:bg-cyan/10 motion-reduce:transition-none desktop:px-[1.04vw] desktop:py-[.16vw] desktop:text-[.83vw]"
              >
                {works.detail}
              </span>
            </Link>
          </div>

          {/* 注意書き */}
          <div className="mt-[1.03vw] px-[1.03vw] text-[3.85vw] leading-[1.8] desktop:mt-[.21vw] desktop:px-[.26vw] desktop:text-[.94vw]">
            <Notices />
          </div>
        </li>
      </ul>
    </section>
  );
}
