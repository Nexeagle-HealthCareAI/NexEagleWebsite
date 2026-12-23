export default function LegalCards({ title, items }: { title: string; items: { title: string; description: string; tag?: string }[] }) {
  return (
    <div className="mb-14">
      <h2 className="font-display text-2xl font-medium tracking-[-0.02em] text-[#12203A]">{title}</h2>
      <ul className="mt-5 grid gap-4 sm:grid-cols-2">
        {items.map((it) => (
          <li key={it.title} className="border-t border-[#12203A] pt-6">
            <div className="flex items-center justify-between gap-3">
              <p className="font-display text-lg font-medium text-[#12203A]">{it.title}</p>
              {it.tag && (
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${it.tag === "Roadmap" ? "bg-[#ECE8DF] text-amber-700" : "border border-[#D9D4CA] text-[#0E7A70]"}`}>{it.tag}</span>
              )}
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-[#3D4A5F]">{it.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
