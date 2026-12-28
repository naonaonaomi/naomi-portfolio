import type { BasicPart as BasicPartData } from "@/lib/content/202612_eclipse/work-documents/types";

// どのタブでも使う本文。文章か箇条書きを出す
export default function BasicPart({ part }: {
  part: BasicPartData;
}) {
  if (part.kind === "list") {
    return (
      <ul className="grid gap-[2.56vw] desktop:gap-[.63vw]">
        {part.items.map((item, index) => (
          <li
            key={index}
            className="relative ps-[4.1vw] before:absolute before:top-[.75em] before:left-[.51vw] before:h-[1.28vw] before:w-[1.28vw] before:rounded-full before:bg-gray-1
              desktop:ps-[1.04vw] desktop:before:left-[.1vw] desktop:before:h-[.31vw] desktop:before:w-[.31vw]"
          >
            {item}
          </li>
        ))}
      </ul>
    );
  }

  return <p className="whitespace-pre-line">{part.lines.join("\n")}</p>;
}
