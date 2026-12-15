import Image from "next/image";
import { eclipseThumbnail } from "@/lib/constants/site";

// 作品のスクリーンショット。押すと作品のサイトを開く
export default function Screenshot({ href, title, visit }: {
  href: string;  // 作品のサイトのURL
  title: string; // 作品名を入れた見出し
  visit: string; // 読み上げ用の「サイトを見る」の文字
}) {
  return (
    <a
      className="block overflow-hidden rounded-[2.05vw] border border-black/20
        transition-[opacity,border-color] duration-200 hover:border-cyan hover:opacity-80 motion-reduce:transition-none desktop:col-span-7 desktop:rounded-[.63vw]"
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
  );
}
