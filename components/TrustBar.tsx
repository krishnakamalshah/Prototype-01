type Stat = { label: string; value: string; icon: string };

type TrustBarProps = {
  stats: Stat[];
};

function Icon({ icon }: { icon: string }) {
  const cls = "h-5 w-5 text-blue-600";
  if (icon === "clock") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={cls} aria-hidden="true">
        <circle cx="12" cy="12" r="8" />
        <path d="M12 7v5l3 2" />
      </svg>
    );
  }
  if (icon === "patients") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={cls} aria-hidden="true">
        <circle cx="9" cy="8" r="3" />
        <path d="M3 20a6 6 0 0 1 12 0" />
        <circle cx="17" cy="9" r="2" />
        <path d="M14 20a5 5 0 0 1 8 0" />
      </svg>
    );
  }
  if (icon === "equipment") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={cls} aria-hidden="true">
        <rect x="4" y="5" width="16" height="12" rx="2" />
        <path d="M8 21h8M12 17v4" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={cls} aria-hidden="true">
      <path d="M12 3v18M3 12h18" />
      <circle cx="12" cy="12" r="8" />
    </svg>
  );
}

export default function TrustBar({ stats }: TrustBarProps) {
  return (
    <section className="border-y border-blue-100 bg-blue-50/60 py-5">
      <div className="container-main grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((item) => (
          <article key={item.label} className="rounded-xl border border-blue-100 bg-white px-4 py-4 shadow-sm">
            <Icon icon={item.icon} />
            <p className="mt-2 text-lg font-semibold text-slate-900">{item.value}</p>
            <p className="text-sm text-slate-600">{item.label}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
