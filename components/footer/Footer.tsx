import { MdOutlineKeyboardArrowUp } from "react-icons/md";
import common from "@/lib/content/common";

// サイト共通のフッター
export default function PortfolioFooter() {
  // デプロイした時点の年（日本時間）
  const year = new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Tokyo", year: "numeric" }).format(new Date());

  return (
    <footer className="mx-[var(--gutter-bar)] grid grid-cols-[1fr_auto_1fr] items-center rounded-t-[8.21vw] bg-black px-[5.13vw] py-[8.21vw] text-white desktop:rounded-t-[3.33vw] desktop:px-[3.33vw] desktop:py-[2.5vw]">
      <p className="col-start-2 text-[2.82vw] tracking-[.14em] uppercase desktop:text-[.83vw]">© {year} {common.author}</p>

      {/* ページの先頭へ戻るボタン */}
      <a
        className="flex h-[11.28vw] min-h-[44px] w-[11.28vw] min-w-[44px] flex-none items-center justify-center justify-self-end transition-colors duration-200 hover:text-cyan motion-reduce:transition-none desktop:h-[2.92vw] desktop:w-[2.92vw]"
        href="#top"
        aria-label={common.toTop}
      >
        <MdOutlineKeyboardArrowUp
          className="h-[6.15vw] w-[6.15vw] flex-none desktop:h-[1.46vw] desktop:w-[1.46vw]"
          aria-hidden="true"
        />
      </a>
    </footer>
  );
}
