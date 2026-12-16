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
      className="relative"
    >
      {/* 言語の一覧を開閉するボタン */}
      <button
        className="group flex min-h-[44px] items-center gap-[1.03vw] text-[2.82vw] tracking-[.14em] uppercase cursor-pointer
          transition-colors duration-200 hover:text-cyan motion-reduce:transition-none aria-expanded:text-cyan
          desktop:gap-[.31vw] desktop:text-[max(12px,.83vw)]"
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-label={`${label} ${localeMeta[locale].label}`}
        aria-expanded={open}
        aria-controls="language-menu"
      >
        <HiOutlineGlobeAlt
          className="h-[4.62vw] w-[4.62vw] flex-none desktop:h-[max(14px,1.04vw)] desktop:w-[max(14px,1.04vw)]"
          aria-hidden="true"
        />
        <span>{localeMeta[locale].short}</span>
        <MdOutlineKeyboardArrowDown
          className="h-[4.1vw] w-[4.1vw] flex-none
            transition-[rotate] duration-200 ease-out motion-reduce:transition-none group-aria-expanded:rotate-180
            desktop:h-[max(12px,.94vw)] desktop:w-[max(12px,.94vw)]"
          aria-hidden="true"
        />
      </button>

      {/* 言語の一覧 */}
      <nav
        id="language-menu"
        className="invisible absolute top-full right-0 w-[46.15vw] -translate-y-[2.05vw] overflow-hidden rounded-[3.08vw] border border-black/10 bg-white p-[1.54vw] opacity-0
          shadow-[0_4.1vw_8.21vw_-4.1vw_color-mix(in_srgb,var(--color-gray-2)_50%,transparent)]
          transition-[opacity,translate,visibility] duration-300 ease-[var(--ease)] motion-reduce:transition-none
          data-[open=true]:visible data-[open=true]:translate-y-0 data-[open=true]:opacity-100
          desktop:w-[max(150px,11.46vw)] desktop:-translate-y-[.42vw] desktop:rounded-[.83vw] desktop:p-[.42vw]
          desktop:shadow-[0_1.25vw_2.5vw_-1.25vw_color-mix(in_srgb,var(--color-gray-2)_50%,transparent)]"
        aria-label={label}
        data-open={open}
        inert={!open}
      >
        <ul>
          {locales.map((target) => (
            <li key={target}>
              <Link
                className="flex min-h-[44px] items-center rounded-[2.05vw] px-[3.59vw] text-[3.59vw]
                  transition-colors duration-200 hover:bg-cyan/10 motion-reduce:transition-none aria-[current=page]:bg-cyan/20 aria-[current=page]:font-semibold
                  desktop:rounded-[.52vw] desktop:px-[.83vw] desktop:text-[max(14px,.94vw)]"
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
