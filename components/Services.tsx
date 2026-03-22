import Image from "next/image";
import { ArrowRightIcon, WhatsAppIcon } from "@/components/CtaIcons";

type Service = { title: string; description: string; icon: string; image: string };

type ServicesUi = {
  title: string;
  allPageTitle: string;
  ctaTitle: string;
  ctaLabel: string;
  ctaHref: string;
  cardCtaLabel: string;
  whatsappMessageTemplate: string;
  previewCount: number;
};

type ServicesProps = {
  ui: ServicesUi;
  services: Service[];
  whatsapp: string;
  mode?: "preview" | "all";
  titleOverride?: string;
};

function sanitizeWhatsapp(value: string) {
  const digits = value.replace(/\D/g, "");
  return digits.startsWith("91") ? digits : `91${digits}`;
}

function buildServiceWhatsappUrl(whatsapp: string, template: string, serviceTitle: string) {
  const message = template.includes("[SERVICE_NAME]")
    ? template.replace("[SERVICE_NAME]", serviceTitle)
    : `${template} (${serviceTitle})`;
  return `https://wa.me/${sanitizeWhatsapp(whatsapp)}?text=${encodeURIComponent(message)}`;
}

export default function Services({ ui, services, whatsapp, mode = "preview", titleOverride }: ServicesProps) {
  const isAllMode = mode === "all";
  const visibleServices = isAllMode ? services : services.slice(0, Math.max(1, ui.previewCount));
  const sectionTitle = titleOverride ?? ui.title;

  return (
    <section id="services" className="bg-[#eef6f8] py-12 sm:py-14 md:py-20">
      <div className="container-main">
        <h2 className="section-title">{sectionTitle}</h2>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {visibleServices.map((service) => (
            <article
              key={service.title}
              className="relative flex min-h-[20rem] flex-col rounded-xl border border-slate-200 bg-slate-50 p-5 shadow-[0_8px_26px_-20px_rgba(15,23,42,0.35)] sm:min-h-[23rem] sm:p-6"
            >
              <h3 className="text-2xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-3xl">{service.title}</h3>
              <div className="relative mt-4 h-28 w-full overflow-hidden rounded-2xl sm:h-32">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
              <p className="mt-3 max-w-[30ch] text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">{service.description}</p>
              <a
                href={buildServiceWhatsappUrl(whatsapp, ui.whatsappMessageTemplate, service.title)}
                target="_blank"
                rel="noreferrer"
                className="cta-base cta-whatsapp cta-sm mt-auto self-start sm:text-base"
              >
                <WhatsAppIcon />
                {ui.cardCtaLabel}
              </a>
            </article>
          ))}

          {!isAllMode && (
            <article className="flex min-h-[20rem] flex-col items-center justify-center rounded-xl border border-blue-100 bg-white p-5 text-center shadow-[0_8px_26px_-20px_rgba(15,23,42,0.35)] sm:min-h-[23rem] sm:p-6">
              <h3 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-4xl">{ui.ctaTitle}</h3>
              <a
                href={ui.ctaHref}
                className="cta-base cta-neutral cta-lg mt-6"
              >
                <ArrowRightIcon />
                {ui.ctaLabel}
              </a>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}
