import Link from "next/link";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import common from "@/lib/content/common";

// パンくずリスト。トップページから今のページまでの道順を出す
export default function Breadcrumb({ items }: {
  items: { label: string; href?: string }[]; // 道順。href がないものは今のページ
}) {
  return (
    <nav
      className="text-[3.08vw] leading-[1.6] desktop:text-[.83vw]"
      aria-label={common.breadcrumb}
    >
      <ol className="flex items-center gap-[1.54vw] desktop:gap-[.42vw]">
        {items.map(({ label, href }, index) => (
          <li
            key={label}
            className="flex items-center gap-[1.54vw] desktop:gap-[.42vw]"
          >
            {index > 0 && (
              <MdOutlineKeyboardArrowRight
                className="h-[4.1vw] w-[4.1vw] flex-none opacity-60 desktop:h-[1.04vw] desktop:w-[1.04vw]"
                aria-hidden="true"
              />
            )}

            {href ? (
              <Link
                className="flex min-h-[44px] items-center transition-colors duration-200 hover:text-cyan motion-reduce:transition-none"
                href={href}
              >
                {label}
              </Link>
            ) : (
              <span
                className="opacity-60"
                aria-current="page"
              >
                {label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
