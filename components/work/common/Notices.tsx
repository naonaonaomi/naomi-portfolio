import { MdWarningAmber } from "react-icons/md";

// 作品の画像についての注意書き
export default function Notices({ short = false }: {
  short?: boolean; // 短い文にするか
}) {
  return (
    <p className="flex gap-[2.05vw] leading-[1.7] text-red desktop:gap-[.52vw]">
      <MdWarningAmber
        className="mt-[.77vw] h-[4.62vw] w-[4.62vw] flex-none desktop:mt-[.1vw] desktop:h-[1.25vw] desktop:w-[1.25vw]"
        aria-hidden="true"
      />
      {short ? (
        <span>
          <strong className="font-extrabold">生成AI</strong>画像
        </span>
      ) : (
        <span>
          画像は<strong className="font-extrabold">生成AI</strong>で制作しています
        </span>
      )}
    </p>
  );
}
