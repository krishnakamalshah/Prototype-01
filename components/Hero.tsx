import Image from "next/image";
import { CalendarIcon, WhatsAppIcon } from "@/components/CtaIcons";

type HeroProps = {
  clinic: { city: string; heroImage: string; whatsapp: string };
  hero: {
    h1Template: string;
    subheadline: string;
    trustSentence: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
    badges: string[];
  };
};

function sanitizeWhatsapp(value: string) {
  const digits = value.replace(/\D/g, "");
  return digits.startsWith("91") ? digits : `91${digits}`;
}

function BadgeIcon({ type }: { type: "star" | "tooth" | "doctor" | "smile" }) {
  const common = "h-4 w-4 text-blue-600";
  if (type === "star") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={common} aria-hidden="true">
        <path d="m12 3 2.7 5.5L21 9.4l-4.5 4.4 1.1 6.2L12 17l-5.6 3 1.1-6.2L3 9.4l6.3-.9L12 3Z" />
      </svg>
    );
  }
  if (type === "tooth") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={common} aria-hidden="true">
        <path d="M6.7 3.8c1.3-.6 2.5-.8 3.5-.4.6.3 1.2.6 1.8.6s1.2-.3 1.8-.6c1-.4 2.2-.2 3.5.4 1.6.7 2.4 2.6 2.1 4.6-.6 4-2.6 8.7-4.5 11.7-.5.8-1.7.6-2-.3l-1-3.7c-.2-.6-1-.6-1.2 0l-1 3.7c-.3 1-1.5 1.1-2 .3-1.9-3-3.9-7.7-4.5-11.7-.3-2 .5-3.9 2.1-4.6Z" />
      </svg>
    );
  }
  if (type === "doctor") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={common} aria-hidden="true">
        <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />
        <path d="M4 21a8 8 0 0 1 16 0" />
        <path d="M19 8h3M20.5 6.5v3" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={common} aria-hidden="true">
      <circle cx="12" cy="12" r="8" />
      <path d="M8.5 10.5h.01M15.5 10.5h.01" />
      <path d="M8 14c1.2 1.2 2.5 1.8 4 1.8s2.8-.6 4-1.8" />
    </svg>
  );
}

export default function Hero({ clinic, hero }: HeroProps) {
  const heading = hero.h1Template.replace("[CITY]", clinic.city);
  const iconTypes: Array<"star" | "tooth" | "doctor" | "smile"> = ["star", "tooth", "doctor", "smile"];

  return (
    <section id="home" className="scroll-mt-24 bg-white py-14 md:py-20">
      <div className="container-main grid gap-10 md:grid-cols-2 md:items-center">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">{heading}</h1>
          <p className="mt-4 text-lg text-slate-700">{hero.subheadline}</p>
          <p className="mt-3 text-sm font-medium text-teal-600">{hero.trustSentence}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#appointment" className="cta-base cta-book cta-md">
              <CalendarIcon />
              {hero.primaryCtaLabel}
            </a>
            <a
              href={`https://wa.me/${sanitizeWhatsapp(clinic.whatsapp)}`}
              target="_blank"
              rel="noreferrer"
              className="cta-base cta-whatsapp cta-md"
            >
              <WhatsAppIcon />
              {hero.secondaryCtaLabel}
            </a>
          </div>

          <div className="mt-7 grid gap-2 sm:grid-cols-2">
            {hero.badges.map((badge, index) => (
              <p key={badge} className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 shadow-sm">
                <BadgeIcon type={iconTypes[index] ?? "star"} />
                <span>{badge}</span>
              </p>
            ))}
          </div>
        </div>

        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg">
          <Image src={clinic.heroImage} alt={heading} width={1200} height={900} priority className="h-auto w-full object-cover" />
        </div>
      </div>
    </section>
  );
}
