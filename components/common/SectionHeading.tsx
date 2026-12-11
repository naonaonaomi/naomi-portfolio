// セクションの見出し
export default function SectionHeading({ title }: {
  title: string;
}) {
  return (
    <h2 className="text-[3.59vw] leading-[1.6] font-semibold tracking-[.14em] uppercase desktop:text-[max(13px,.94vw)]">{title}</h2>
  );
}
