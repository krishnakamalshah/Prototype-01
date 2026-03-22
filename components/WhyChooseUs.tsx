"use client";

type WhyChooseUsProps = {
  data: {
    eyebrow: string;
    title: string;
    subtitle: string;
    panelTitle: string;
    panelDescription: string;
    ctaLabel: string;
    ctaHref: string;
    items: Array<{ title: string; description: string; icon: string }>;
  };
};

function WhyIcon({ icon }: { icon: string }) {
  const cls = "h-5 w-5 text-white";
  if (icon === "experience") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className={cls} aria-hidden="true">
        <circle cx="12" cy="8" r="3.2" />
        <path d="M5.5 19a6.5 6.5 0 0 1 13 0" />
        <path d="M17.5 10.5h3M19 9v3" />
      </svg>
    );
  }
  if (icon === "painless") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className={cls} aria-hidden="true">
        <path d="M12 20c4-2.6 7-6 7-10a4 4 0 0 0-7-2.6A4 4 0 0 0 5 10c0 4 3 7.4 7 10Z" />
      </svg>
    );
  }
  if (icon === "technology") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className={cls} aria-hidden="true">
        <rect x="3" y="4" width="18" height="12" rx="2" />
        <path d="M8 20h8M12 16v4" />
      </svg>
    );
  }
  if (icon === "care") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className={cls} aria-hidden="true">
        <path d="M8 12h8M12 8v8" />
        <circle cx="12" cy="12" r="9" />
      </svg>
    );
  }
  if (icon === "accuracy") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className={cls} aria-hidden="true">
        <circle cx="12" cy="12" r="7.5" />
        <circle cx="12" cy="12" r="2.5" />
        <path d="M12 4v2.5M12 17.5V20M4 12h2.5M17.5 12H20" />
      </svg>
    );
  }
  if (icon === "comfort") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className={cls} aria-hidden="true">
        <rect x="6" y="9" width="12" height="9" rx="2" />
        <path d="M9 9V7a3 3 0 0 1 6 0v2M10 13h4" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className={cls} aria-hidden="true">
      <path d="M7 12h10" />
      <path d="M12 7v10" />
      <circle cx="12" cy="12" r="8" />
    </svg>
  );
}

export default function WhyChooseUs({ data }: WhyChooseUsProps) {
  return (
    <section className="bg-white py-12 md:py-16">
      <div className="container-main">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-teal-600 md:text-sm">{data.eyebrow}</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-900 md:text-4xl md:leading-tight">{data.title}</h2>
          <div className="mx-auto mt-4 h-1 w-24 rounded-full bg-gradient-to-r from-teal-400 to-blue-500 md:w-28" aria-hidden="true" />
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-slate-600 md:text-[0.98rem] md:leading-7">{data.subtitle}</p>
        </div>

        <div className="mx-auto mt-8 max-w-5xl">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {data.items.map((item, index) => {
              const accentClasses = [
                "bg-[linear-gradient(135deg,#2563eb_0%,#1d4ed8_100%)]",
                "bg-[linear-gradient(135deg,#0f766e_0%,#14b8a6_100%)]",
                "bg-[linear-gradient(135deg,#1e293b_0%,#334155_100%)]",
                "bg-[linear-gradient(135deg,#2563eb_0%,#0ea5e9_100%)]",
                "bg-[linear-gradient(135deg,#0f766e_0%,#22c55e_100%)]"
              ];
              const accentClass = accentClasses[index % accentClasses.length];

              return (
                <article
                  key={item.title}
                  className="animate-fade-up-soft group relative overflow-hidden rounded-[1.55rem] border border-blue-100/70 bg-[linear-gradient(180deg,rgba(255,255,255,0.96)_0%,rgba(248,251,255,0.94)_100%)] p-5 shadow-[0_24px_52px_-38px_rgba(15,23,42,0.24)] transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_28px_58px_-36px_rgba(37,99,235,0.28)]"
                  style={{ animationDelay: `${index * 90}ms` }}
                >
                  <div className="absolute right-0 top-0 h-24 w-24 rounded-full bg-blue-100/60 blur-3xl" aria-hidden="true" />
                  <div className="relative z-10 flex items-start gap-4">
                    <div className={`timeline-icon-glow flex h-12 w-12 shrink-0 items-center justify-center rounded-[1rem] ${accentClass} shadow-[0_18px_34px_-22px_rgba(37,99,235,0.45)] transition-transform duration-300 group-hover:scale-105`}>
                      <WhyIcon icon={item.icon} />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-lg font-semibold tracking-tight text-slate-900 transition-colors duration-300 group-hover:text-blue-700 md:text-[1.12rem]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
