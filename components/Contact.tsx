type ContactProps = {
  clinic: {
    address: string;
    phone: string;
    whatsapp: string;
    email: string;
    mapEmbed: string;
  };
  contact: {
    title: string;
    addressLabel: string;
    phoneLabel: string;
    emailLabel: string;
  };
};

function sanitizePhone(value: string) {
  return value.replace(/[^\d+]/g, "");
}

function sanitizeWhatsapp(value: string) {
  const digits = value.replace(/\D/g, "");
  return digits.startsWith("91") ? digits : `91${digits}`;
}

function ContactIcon({ type }: { type: "address" | "phone" | "whatsapp" | "email" | "directions" }) {
  const className = "h-5 w-5";

  if (type === "address") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
        <path d="M12 21s6-4.8 6-10a6 6 0 1 0-12 0c0 5.2 6 10 6 10Z" />
        <circle cx="12" cy="11" r="2.5" />
      </svg>
    );
  }

  if (type === "phone") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
        <path d="M6.8 3.5h2.7l1.4 3.8-1.7 1.9a15.4 15.4 0 0 0 5.6 5.6l1.9-1.7 3.8 1.4v2.7a1.7 1.7 0 0 1-1.8 1.7A16.9 16.9 0 0 1 5.1 5.3a1.7 1.7 0 0 1 1.7-1.8Z" />
      </svg>
    );
  }

  if (type === "whatsapp") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M12 3.2a8.8 8.8 0 0 0-7.6 13.3L3 21l4.7-1.2A8.8 8.8 0 1 0 12 3.2Zm0 15.9c-1.2 0-2.4-.3-3.4-.9l-.2-.1-2.8.7.8-2.7-.2-.3a7.1 7.1 0 1 1 5.8 3.3Zm3.9-5.3c-.2-.1-1.3-.6-1.5-.7s-.4-.1-.5.1-.6.7-.7.8-.3.2-.5.1a5.8 5.8 0 0 1-1.7-1.1 6.3 6.3 0 0 1-1.2-1.5c-.1-.2 0-.4.1-.5l.3-.3.2-.3.1-.4c0-.1-.1-.3-.1-.4l-.7-1.6c-.2-.4-.4-.3-.5-.3h-.5c-.2 0-.4.1-.6.3s-.8.8-.8 1.9.8 2.2.9 2.4a8.4 8.4 0 0 0 3.2 3c1.9.8 1.9.6 2.3.6s1.3-.5 1.5-.9.2-.9.2-1-.2-.2-.4-.3Z" />
      </svg>
    );
  }

  if (type === "email") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="2.5" />
        <path d="m5 7 7 5 7-5" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
      <path d="M14 4h6v6" />
      <path d="M10 14 20 4" />
      <path d="M20 13.2V19a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h5.8" />
    </svg>
  );
}

function ContactCard({
  label,
  value,
  href,
  icon,
  accentClass,
  actionLabel
}: {
  label: string;
  value: string;
  href?: string;
  icon: "address" | "phone" | "whatsapp" | "email";
  accentClass: string;
  actionLabel?: string;
}) {
  const content = href ? (
    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noreferrer" : undefined} className="group block">
      <span className="text-sm font-medium text-slate-500">{label}</span>
      <span className="mt-1 block text-[1.05rem] font-semibold leading-7 text-slate-900 transition-colors duration-200 group-hover:text-blue-700">
        {value}
      </span>
    </a>
  ) : (
    <>
      <span className="text-sm font-medium text-slate-500">{label}</span>
      <p className="mt-1 text-[1.05rem] font-semibold leading-7 text-slate-900">{value}</p>
    </>
  );

  return (
    <div className="group relative overflow-hidden rounded-[1.35rem] border border-white/70 bg-white/80 px-4 py-4 shadow-[0_22px_45px_-32px_rgba(15,23,42,0.2)] backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-blue-100 hover:shadow-[0_28px_52px_-34px_rgba(37,99,235,0.24)] sm:px-5">
      <div className={`absolute inset-x-0 top-0 h-1 ${accentClass}`} aria-hidden="true" />
      <div className="flex items-start gap-3">
        <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-[1rem] ${accentClass} text-white shadow-lg`}>
          <ContactIcon type={icon} />
        </div>
        <div className="min-w-0 flex-1">{content}</div>
        {href ? (
          <a
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel={href.startsWith("http") ? "noreferrer" : undefined}
            aria-label={actionLabel ?? label}
            className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-200 hover:text-blue-700"
          >
            <ContactIcon type={icon} />
          </a>
        ) : null}
      </div>
    </div>
  );
}

export default function Contact({ clinic, contact }: ContactProps) {
  const phoneHref = `tel:${sanitizePhone(clinic.phone)}`;
  const whatsappHref = `https://wa.me/${sanitizeWhatsapp(clinic.whatsapp)}`;
  const emailHref = `mailto:${clinic.email}`;
  const fullMapHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(clinic.address)}`;
  const directionsHref = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(clinic.address)}&travelmode=driving`;

  return (
    <section
      id="contact"
      className="relative overflow-hidden py-14 md:py-20"
    >
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,#f8fbff_0%,#f4fbfa_52%,#ffffff_100%)]" aria-hidden="true" />
      <div className="absolute -left-20 top-16 -z-10 h-48 w-48 rounded-full bg-blue-100/70 blur-3xl" aria-hidden="true" />
      <div className="absolute -right-10 bottom-12 -z-10 h-56 w-56 rounded-full bg-teal-100/70 blur-3xl" aria-hidden="true" />

      <div className="container-main">
        <div className="mx-auto max-w-3xl text-center">
          <p className="inline-flex items-center rounded-full border border-blue-100 bg-white/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-blue-700 shadow-sm backdrop-blur-sm">
            Reach Us Easily
          </p>
          <h2 className="section-title mt-4">{contact.title}</h2>
          <p className="section-subtitle mx-auto text-balance">
            Make your visit feel simple from the very first tap. Call, email, or open directions instantly and find the clinic without friction.
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-[0.84fr_1.16fr] lg:items-stretch">
          <article className="relative overflow-hidden rounded-[1.8rem] border border-blue-100/80 bg-white/80 p-4 shadow-[0_30px_70px_-40px_rgba(37,99,235,0.22)] backdrop-blur-sm sm:p-5">
            <div className="absolute right-0 top-0 h-28 w-28 rounded-full bg-blue-100/80 blur-3xl" aria-hidden="true" />
            <div className="absolute bottom-0 left-0 h-28 w-28 rounded-full bg-teal-100/80 blur-3xl" aria-hidden="true" />

            <div className="relative">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-600">Clinic Details</p>
                  <h3 className="mt-1.5 text-xl font-semibold tracking-tight text-slate-900">Call, message, or visit with ease</h3>
                </div>
              </div>

              <div className="mt-4 grid gap-3.5">
                <ContactCard
                  label={contact.addressLabel}
                  value={clinic.address}
                  icon="address"
                  accentClass="bg-[linear-gradient(135deg,#2563eb_0%,#1d4ed8_100%)]"
                />
                <ContactCard
                  label={contact.phoneLabel}
                  value={clinic.phone}
                  href={phoneHref}
                  icon="phone"
                  accentClass="bg-[linear-gradient(135deg,#0f766e_0%,#14b8a6_100%)]"
                  actionLabel="Call clinic"
                />
                <ContactCard
                  label="WhatsApp"
                  value={clinic.whatsapp}
                  href={whatsappHref}
                  icon="whatsapp"
                  accentClass="bg-[linear-gradient(135deg,#16a34a_0%,#22c55e_100%)]"
                  actionLabel="Chat on WhatsApp"
                />
                <ContactCard
                  label={contact.emailLabel}
                  value={clinic.email}
                  href={emailHref}
                  icon="email"
                  accentClass="bg-[linear-gradient(135deg,#1e293b_0%,#334155_100%)]"
                  actionLabel="Send email"
                />
              </div>
            </div>
          </article>

          <div className="relative overflow-hidden rounded-[1.8rem] border border-blue-100/80 bg-white p-3 shadow-[0_30px_70px_-40px_rgba(15,23,42,0.22)] sm:p-4">
            <div className="absolute inset-x-4 top-4 z-10 flex items-center justify-between gap-3 rounded-2xl border border-white/70 bg-white/90 px-4 py-3 shadow-[0_18px_45px_-34px_rgba(15,23,42,0.28)] backdrop-blur-sm sm:inset-x-6">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">Location Preview</p>
                <p className="mt-1 text-sm font-semibold text-slate-900">Open the full map or start directions from your location</p>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={fullMapHref}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Open full map"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-200 hover:text-blue-700"
                >
                  <ContactIcon type="address" />
                </a>
                <a
                  href={directionsHref}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Get directions from current location"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-blue-200 bg-blue-600 text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-blue-700"
                >
                  <ContactIcon type="directions" />
                </a>
              </div>
            </div>

            <div className="overflow-hidden rounded-[1.6rem] border border-slate-200 bg-slate-100">
              <iframe
                src={clinic.mapEmbed}
                title={contact.title}
                width="100%"
                height="100%"
                loading="lazy"
                className="min-h-[420px] w-full"
                style={{ border: 0 }}
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
