import Image from "next/image";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import { eclipseThumbnail } from "@/lib/constants/site";

// 作品のスクリーンショット。押すと作品のサイトを開く
export default function Screenshot({ href, title, visit }: {
  href: string;  // 作品のサイトのURL
  title: string; // 作品名を入れた見出し
  visit: string; // 「サイトを見る」の文字
}) {
  return (
    <>
      {/* スクリーンショット */}
      <a
        className="block overflow-hidden rounded-[2.05vw] border border-black/20 transition-opacity duration-200 hover:opacity-80 motion-reduce:transition-none desktop:col-span-7 desktop:rounded-[.63vw]"
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${title} — ${visit}`}
      >
        <Image
          src={eclipseThumbnail.src}
          alt=""
          width={eclipseThumbnail.width}
          height={eclipseThumbnail.height}
          sizes="(min-width: 761px) 40vw, 90vw"
          priority
          className="aspect-video w-full object-cover"
        />
      </a>

      {/* サイトへのボタン */}
      <a
        className="mt-[4.1vw] flex min-h-[44px] items-center justify-center gap-[1.03vw] rounded-[2.05vw] bg-black text-[3.85vw] font-semibold tracking-[.08em] text-white desktop:hidden"
        href={href}
        target="_blank"
        rel="noopener noreferrer"
      >
        {visit}
        <MdOutlineKeyboardArrowRight
          className="h-[5.13vw] w-[5.13vw] flex-none"
          aria-hidden="true"
        />
      </a>
    </>
  );
}
