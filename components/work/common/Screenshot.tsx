import Image from "next/image";
import { MdOpenInNew } from "react-icons/md";
import { eclipseThumbnail } from "@/lib/site";

// 作品のスクリーンショット。押すと作品のサイトを新しいタブで開く
export default function Screenshot({ href, title, visit, sizes }: {
  href: string;  // 作品のサイトのURL
  title: string; // 作品名を入れた見出し
  visit: string; // 読み上げ用の「サイトを見る」の文字
  sizes: string; // 画面幅ごとの表示サイズ
}) {
  return (
    <a
      className="group relative block overflow-hidden rounded-[2.05vw] border border-black/20 transition-colors duration-200 hover:border-cyan motion-reduce:transition-none desktop:rounded-[.63vw]"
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
        sizes={sizes}
        priority
        className="aspect-video w-full object-cover transition-opacity duration-200 group-hover:opacity-80 motion-reduce:transition-none"
      />

      {/* 新しいタブで開く印 */}
      <span
        className="absolute inset-0 flex items-center justify-center opacity-0
          transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
      >
        <span className="flex h-[10.26vw] w-[10.26vw] items-center justify-center rounded-full bg-black/35 text-white desktop:h-[2.5vw] desktop:w-[2.5vw]">
          <MdOpenInNew
            className="h-[4.62vw] w-[4.62vw] flex-none desktop:h-[1.25vw] desktop:w-[1.25vw]"
            aria-hidden="true"
          />
        </span>
      </span>
    </a>
  );
}
