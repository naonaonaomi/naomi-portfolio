import { FaGithub } from "react-icons/fa";
import { MdOpenInNew } from "react-icons/md";
import { eclipseGithubUrl, eclipseUrl } from "@/lib/site";

// 作品のサイトとソースコードへのリンクのボタン
export default function Links() {
  const links = [
    { label: "作品サイト",   href: eclipseUrl,       Icon: MdOpenInNew },
    { label: "ソースコード", href: eclipseGithubUrl, Icon: FaGithub },
  ];

  return (
    <ul className="grid grid-cols-2 gap-[4.1vw] desktop:gap-[1.04vw]">
      {links.map(({ label, href, Icon }) => (
        <li key={href}>
          <a
            className="flex h-full min-h-[44px] items-center justify-center gap-[2.05vw] rounded-full bg-gray-2 px-[3.08vw] py-[2.05vw] leading-[1.5] font-semibold shadow-[0_.77vw_1.03vw_-.26vw_color-mix(in_srgb,var(--color-black)_26%,transparent)]
              transition-[color,box-shadow,translate] duration-200 hover:text-cyan active:translate-y-[.51vw] active:shadow-[0_.26vw_.51vw_-.26vw_color-mix(in_srgb,var(--color-black)_26%,transparent)] motion-reduce:transition-none desktop:gap-[.52vw] desktop:px-[.83vw] desktop:py-[.52vw] desktop:shadow-[0_.26vw_.36vw_-.08vw_color-mix(in_srgb,var(--color-black)_26%,transparent)] desktop:active:translate-y-[.16vw] desktop:active:shadow-[0_.1vw_.16vw_-.08vw_color-mix(in_srgb,var(--color-black)_26%,transparent)]"
            href={href}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon
              className="h-[4.62vw] w-[4.62vw] flex-none desktop:h-[1.15vw] desktop:w-[1.15vw]"
              aria-hidden="true"
            />
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}
