// セクションの見出し
export default function SectionHeading({ title, lead }: {
  title: string;
  lead?: string; // 見出しに添える短い文
}) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-[4.1vw] gap-y-[1.03vw] border-b border-black/20 pb-[3.08vw] desktop:gap-x-[1.67vw] desktop:pb-[1.04vw]">
      <h2 className="font-bold text-[8.21vw] leading-[1.1] tracking-[-.02em] desktop:text-[2.5vw]">{title}</h2>
      {lead && (
        <p className="text-[3.33vw] leading-[1.6] desktop:text-[max(13px,1.04vw)]">{lead}</p>
      )}
    </div>
  );
}
