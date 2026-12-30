type FeatureCardProps = { number: string; title: string; description: string; mark: string };
export function FeatureCard({ number, title, description, mark }: FeatureCardProps) {
  return (
    <article className="group rounded-2xl border border-[var(--line)] bg-white/70 p-6 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-[#26382b]/5">
      <div className="mb-8 flex items-center justify-between"><span className="text-xs tracking-[0.2em] text-[var(--muted)]">{number}</span><span className="text-2xl" aria-hidden="true">{mark}</span></div>
      <h3 className="mb-3 text-xl font-bold tracking-tight">{title}</h3>
      <p className="text-sm leading-7 text-[var(--muted)]">{description}</p>
    </article>
  );
}
