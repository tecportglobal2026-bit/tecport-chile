export default function TextGrid({ items }: { items: string[] }) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {items.map((item) => (
        <article
          key={item}
          className="rounded-[18px] border border-white/10 bg-white/5 px-6 py-5"
        >
          <p className="font-sans text-base leading-relaxed text-white/85 md:text-lg">{item}</p>
        </article>
      ))}
    </div>
  );
}
