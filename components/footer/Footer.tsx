import { MdOutlineKeyboardArrowUp } from "react-icons/md";
import common from "@/lib/content/common";

// サイト共通のフッター
export default function PortfolioFooter() {
  // デプロイした時点の年（日本時間）
  const year = new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Tokyo", year: "numeric" }).format(new Date());

  return (
    <footer className="flex items-center justify-between bg-black px-[var(--gutter)] py-[4.1vw] text-white desktop:py-[1.25vw]">
      <p className="text-[2.82vw] tracking-[.14em] uppercase desktop:text-[.83vw]">© {year} {common.author}</p>

      {/* ページの先頭へ戻るボタン */}
      <a
        className="flex h-[11.28vw] min-h-[44px] w-[11.28vw] min-w-[44px] flex-none items-center justify-center transition-colors duration-200 hover:text-cyan motion-reduce:transition-none desktop:h-[2.92vw] desktop:w-[2.92vw]"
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
