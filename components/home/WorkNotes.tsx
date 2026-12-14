import { FaGithub } from "react-icons/fa";

// 作品解説を、見出し付きの枠で縦に並べる
export default function WorkNotes({ notes, facts }: {
  notes: { term: string; body: string }[];                 // 見出しと解説
  facts: { term: string; value: string; href?: string }[]; // 最初の枠に出す制作情報。href があればリンクにする
}) {
  return (
    <div className="mt-[12.31vw] space-y-[8.21vw] desktop:mt-[5vw] desktop:space-y-[2.5vw]">
      {notes.map((note, index) => (
        <section key={note.term}>
          {/* 見出し */}
          <h3
            className="relative -mb-px flex min-h-[44px] w-fit items-center border border-black/20 border-b-yellow bg-yellow px-[6.15vw] text-[3.85vw] font-semibold
              desktop:px-[2.08vw] desktop:text-[max(13px,1.04vw)]"
          >
            {note.term}
          </h3>

          {/* 解説 */}
          <div className="border border-black/20 bg-yellow p-[6.15vw] text-[3.85vw] leading-[1.9] desktop:p-[2.5vw] desktop:text-[max(13px,1.04vw)]">
            {index === 0 ? (
              <dl className="grid gap-[2.05vw] desktop:gap-[.63vw]">
                {facts.map((fact) => (
                  <div
                    key={fact.term}
                    className="flex gap-[4.1vw] text-[3.59vw] leading-[1.6] desktop:gap-[1.25vw] desktop:text-[1.04vw]"
                  >
                    <dt className="w-[22.56vw] flex-none text-gray desktop:w-[6.25vw]">{fact.term}</dt>
                    <dd className="min-w-0 break-words">
                      {fact.href ? (
                        <a
                          className="inline-flex items-center gap-[2.05vw] underline underline-offset-[.3em] hover:text-gray desktop:gap-[.52vw]"
                          href={fact.href}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <FaGithub
                            className="h-[4.62vw] w-[4.62vw] flex-none desktop:h-[1.25vw] desktop:w-[1.25vw]"
                            aria-hidden="true"
                          />
                          {fact.value}
                        </a>
                      ) : fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p>{note.body}</p>
            )}
          </div>
        </section>
      ))}
    </div>
  );
}
