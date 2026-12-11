// 言語を切り替えるメニュー

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useRef, useState } from "react";
import { HiOutlineGlobeAlt } from "react-icons/hi2";
import { MdOutlineKeyboardArrowDown } from "react-icons/md";
import useDismiss from "@/lib/hooks/useDismiss";
import { locales, localeMeta, type Locale } from "@/lib/i18n/config";

export default function LanguageMenu({ locale, label }: {
  locale: Locale;
  label: string; // 読み上げ用の名前
}) {
  const menuRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname(); // 今のパス

  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  // メニューの外のクリックと Escape キーで閉じる
  useDismiss(menuRef, open, close);

  return (
    <div
      ref={menuRef}
      className="relative ml-auto"
    >
      {/* 言語の一覧を開閉するボタン */}
      <button
        className="group flex min-h-[44px] items-center gap-[2.05vw] text-[3.59vw] font-semibold tracking-[.08em] cursor-pointer
          transition-colors duration-200 hover:text-brown motion-reduce:transition-none aria-expanded:text-brown
          desktop:gap-[.42vw] desktop:text-[.73vw]"
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-label={`${label} ${localeMeta[locale].label}`}
        aria-expanded={open}
        aria-controls="language-menu"
      >
        <HiOutlineGlobeAlt
          className="h-[5.13vw] w-[5.13vw] flex-none desktop:h-[1.04vw] desktop:w-[1.04vw]"
          aria-hidden="true"
        />
        <span>{localeMeta[locale].short}</span>
        <MdOutlineKeyboardArrowDown
          className="h-[4.1vw] w-[4.1vw] flex-none
            transition-[rotate] duration-100 ease-out motion-reduce:transition-none group-aria-expanded:rotate-180
            desktop:h-[.83vw] desktop:w-[.83vw]"
          aria-hidden="true"
        />
      </button>

      {/* 言語の一覧 */}
      <nav
        id="language-menu"
        className="absolute top-full right-0 z-[10] w-[41.03vw] border border-black/20 bg-white desktop:w-[8.33vw]"
        aria-label={label}
        hidden={!open}
      >
        <ul>
          {locales.map((target) => (
            <li key={target}>
              <Link
                className="flex min-h-[44px] items-center px-[4.1vw] text-[3.59vw]
                  transition-colors duration-200 hover:bg-beige motion-reduce:transition-none aria-[current=page]:bg-beige
                  desktop:px-[.83vw] desktop:text-[.73vw]"
                href={pathname.replace(/^\/[^/]+/, `/${target}`)}
                lang={target}
                prefetch={false}
                aria-current={target === locale ? "page" : undefined}
                onClick={close}
              >
                {localeMeta[target].label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
