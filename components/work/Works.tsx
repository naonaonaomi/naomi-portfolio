import Documents from "@/components/work/documents/Documents";
import Overview from "@/components/work/Overview";
import Screenshot from "@/components/work/Screenshot";
import { eclipseUrl, eclipseWork } from "@/lib/constants/site";
import { localeMeta, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";

// 作品の紹介。スクリーンショット、概要、制作資料を並べる
export default function Works({ locale, dict }: {
  locale: Locale;
  dict: Pick<Dictionary, "home">;
}) {
  const { work } = dict.home;
  const href = `${eclipseUrl}/${localeMeta[locale].eclipse}`;

  // 作品名を入れた見出し
  const title = work.title.replace("{game}", `${eclipseWork.name}: ${eclipseWork.subtitle.toUpperCase()}`);

  return (
    <section
      id="works"
      className="px-[var(--gutter)] pt-[22.56vw] pb-[24.62vw] desktop:pt-[8.54vw] desktop:pb-[9.38vw]"
    >
      <h2 className="text-[4.62vw] leading-[1.6] font-semibold tracking-[.06em] uppercase desktop:text-[max(20px,1.67vw)] desktop:tracking-[.14em]">{title}</h2>

      <article className="mt-[8.21vw] desktop:mt-[3.33vw]">
        <div className="desktop:grid desktop:grid-cols-12 desktop:items-center desktop:gap-x-[2.5vw]">
          <Screenshot
            href={href}
            title={title}
            visit={work.visit}
          />

          {/* 概要 */}
          <div className="mt-[12.31vw] desktop:col-span-5 desktop:col-start-8 desktop:mt-0">
            <Overview
              href={href}
              locale={locale}
              dict={dict}
            />
          </div>
        </div>

        {/* 制作資料 */}
        <div className="mt-[16.41vw] text-[3.85vw] leading-[2] desktop:mt-[6.67vw] desktop:text-[max(14px,.94vw)]">
          <Documents label={work.documents} />
        </div>
      </article>
    </section>
  );
}
