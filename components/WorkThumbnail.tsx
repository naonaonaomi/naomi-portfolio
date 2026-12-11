import Image from "next/image";

// TOPで横並びに表示する作品サムネカード
type Props = {
  href: string;  // 作品のサイトのURL
  image: {
    src: string;
    width: number;
    height: number;
  };
  label: string;
  title: string;
  description: string;
};

export default function WorkThumbnail({ href, image, label, title, description }: Props) {
  return (
    <a
      href={href}
      className="group flex flex-col overflow-hidden rounded-xl border border-black/20 desktop:w-[20.83vw]
        transition-colors hover:border-beige-hover"
    >
      {/* サムネ画像 */}
      <Image
        src={image.src}
        alt=""
        width={image.width}
        height={image.height}
        sizes="(min-width: 761px) 21vw, 100vw"
        className="aspect-video w-full border-b border-black/20 bg-beige object-cover"
      />
      <div className="p-5">
        <span className="text-xs text-brown">{label}</span>
        <h2 className="mt-1 text-lg font-semibold">{title}</h2>
        <p className="mt-2 text-sm text-black">{description}</p>
      </div>
    </a>
  );
}
