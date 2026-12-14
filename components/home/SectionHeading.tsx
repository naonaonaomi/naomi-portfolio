// セクションの見出し
export default function SectionHeading({ title }: {
  title: string;
}) {
  return (
    <h2 className="text-[5.13vw] leading-[1.6] font-semibold tracking-[.14em] uppercase desktop:text-[max(18px,1.46vw)]">{title}</h2>
  );
}
