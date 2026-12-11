import { MdOutlineKeyboardArrowUp } from "react-icons/md";
import { portfolioSite } from "@/lib/constants/site";
import type { Dictionary } from "@/lib/i18n/dictionaries";

// サイト共通のフッター
export default function PortfolioFooter({ dict }: {
  dict: Pick<Dictionary, "common">;
}) {
  return (
    <footer className="flex items-center justify-between bg-black px-[var(--gutter)] py-[3.08vw] text-white desktop:py-[.83vw]">
      <p className="text-[2.82vw] tracking-[.14em] uppercase desktop:text-[max(10px,.73vw)]">© 2026 {portfolioSite.author}</p>

      {/* ページの先頭へ戻るボタン */}
      <a
        className="flex h-[11.28vw] min-h-[44px] w-[11.28vw] min-w-[44px] flex-none items-center justify-center transition-colors duration-200 hover:text-beige motion-reduce:transition-none desktop:h-[2.92vw] desktop:w-[2.92vw]"
        href="#top"
        aria-label={dict.common.toTop}
      >
        <MdOutlineKeyboardArrowUp
          className="h-[6.15vw] w-[6.15vw] flex-none desktop:h-[max(18px,1.46vw)] desktop:w-[max(18px,1.46vw)]"
          aria-hidden="true"
        />
      </a>
    </footer>
  );
}
