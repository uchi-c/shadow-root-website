export function InfoGrid({
  items
}: {
  items: { title: string; body: string }[];
}) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <article
          key={item.title}
          className="rounded-md border border-white/10 bg-white/[0.03] p-6 shadow-soft-ring"
        >
          <h3 className="text-lg font-semibold text-ivory">{item.title}</h3>
          <p className="mt-3 text-sm leading-6 text-steel">{item.body}</p>
        </article>
      ))}
    </div>
  );
}
