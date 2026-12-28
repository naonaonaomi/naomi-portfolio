import Link from "next/link";
import Breadcrumb from "@/components/breadcrumb/Breadcrumb";
import { MdArrowBack } from "react-icons/md";
import Documents from "@/components/work/202612_eclipse/documents/Documents";
import Overview from "@/components/work/202612_eclipse/Overview";
import Screenshot from "@/components/work/common/Screenshot";
import { eclipseUrl, homePath } from "@/lib/site";
import work from "@/lib/content/202612_eclipse/eclipse";
import common from "@/lib/content/common";

// 作品の紹介。スクリーンショット、概要、制作資料を並べる
export default function Works() {
  return (
    <section
      id="works"
      className="relative px-[var(--gutter)] pt-[22.56vw] pb-[24.62vw] desktop:pt-[5.21vw] desktop:pb-[9.38vw]"
    >
      {/* パンくずリスト */}
      <div className="absolute top-[var(--header-height)] right-[var(--gutter)] left-[var(--gutter)] flex h-[12.31vw] items-center desktop:top-0 desktop:h-[5.21vw]">
        <Breadcrumb
          items={[
            { label: common.home, href: homePath },
            { label: work.shortTitle },
          ]}
        />
      </div>

      <div className="flex items-center gap-[3.08vw] desktop:gap-[.83vw]">
        {/* トップページへ戻るボタン */}
        <Link
          className="raised-button flex h-[11.28vw] min-h-[44px] w-[11.28vw] min-w-[44px] flex-none items-center justify-center desktop:h-[2.92vw] desktop:w-[2.92vw]"
          href={homePath}
          aria-label={common.toHome}
        >
          <MdArrowBack
            className="h-[5.13vw] w-[5.13vw] flex-none desktop:h-[1.25vw] desktop:w-[1.25vw]"
            aria-hidden="true"
          />
        </Link>

        <h1 className="text-[4.62vw] leading-[1.6] font-semibold tracking-[.06em] uppercase desktop:text-[1.67vw] desktop:tracking-[.14em]">{work.title}</h1>
      </div>

      <article className="mt-[8.21vw] desktop:mt-[3.33vw]">
        <div className="desktop:grid desktop:grid-cols-12 desktop:items-center desktop:gap-x-[2.5vw]">
          {/* スクリーンショット */}
          <div className="desktop:col-span-7">
            <Screenshot
              href={eclipseUrl}
              title={work.title}
              visit={work.visit}
              sizes="(min-width: 761px) 40vw, 90vw"
            />
          </div>

          {/* 概要 */}
          <div className="mt-[12.31vw] desktop:col-span-5 desktop:col-start-8 desktop:mt-0">
            <Overview />
          </div>
        </div>

        {/* 制作資料 */}
        <div className="mt-[16.41vw] text-[3.85vw] leading-[2] desktop:mt-[6.67vw] desktop:text-[.94vw]">
          <Documents label={work.documents} />
        </div>
      </article>
    </section>
  );
}
