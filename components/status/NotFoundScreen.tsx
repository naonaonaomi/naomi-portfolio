// 404を伝える案内

"use client";

import Link from "next/link";
import { Fragment, useEffect } from "react";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import { homePath } from "@/lib/constants/site";
import status from "@/lib/content/status";

export default function NotFoundScreen() {
  const { label, heading, body } = status.notFound;

  // 表示している間だけ、タブの名前の先頭に案内を付ける
  useEffect(() => {
    const original = document.title;
    document.title = `${label} | ${original}`;

    return () => {
      document.title = original;
    };
  }, [label]);

  return (
    <div className="px-[var(--gutter)] pt-[19.49vw] pb-[16.41vw] desktop:pt-[7.5vw] desktop:pb-[6.25vw]">
      {/* 案内の文章 */}
      <p className="text-[3.59vw] leading-[1.6] font-semibold tracking-[.14em] text-cyan uppercase desktop:text-[1.04vw]">404 Not Found</p>
      <h1 className="mt-[4.1vw] text-[6.15vw] leading-[1.4] font-semibold whitespace-pre-line desktop:mt-[1.25vw] desktop:text-[2.08vw]">{heading}</h1>
      <p className="mt-[4.1vw] text-[3.85vw] leading-[1.9] desktop:mt-[1.25vw] desktop:text-[1.15vw]">
        {body.map((sentence, index) => (
          <Fragment key={sentence}>
            {index > 0 && <br className="hidden desktop:block" />}
            {sentence}
          </Fragment>
        ))}
      </p>

      {/* トップへ戻るリンク */}
      <Link
        className="group mt-[6.15vw] inline-flex min-h-[44px] items-center gap-[2.05vw] bg-cyan pr-[4.1vw] pl-[5.13vw] text-[3.59vw] font-semibold tracking-[.08em] text-black
          transition-colors duration-200 hover:bg-black hover:text-white focus-visible:bg-black focus-visible:text-white motion-reduce:transition-none
          desktop:mt-[1.67vw] desktop:gap-[.42vw] desktop:pr-[.83vw] desktop:pl-[1.25vw] desktop:text-[.94vw]"
        href={homePath}
      >
        {status.toTop}
        <MdOutlineKeyboardArrowRight
          className="h-[5.13vw] w-[5.13vw] flex-none
            transition-[translate] duration-200 ease-out group-hover:translate-x-[1.03vw] group-focus-visible:translate-x-[1.03vw] motion-reduce:transition-none
            desktop:h-[1.25vw] desktop:w-[1.25vw] desktop:group-hover:translate-x-[.26vw] desktop:group-focus-visible:translate-x-[.26vw]"
          aria-hidden="true"
        />
      </Link>
    </div>
  );
}
