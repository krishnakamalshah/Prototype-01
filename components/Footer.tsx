import Image from "next/image";
import { CallIcon, WhatsAppIcon } from "@/components/CtaIcons";

type FooterProps = {
  clinic: {
    name: string;
    logo: string;
    phone: string;
    email: string;
    whatsapp: string;
  };
  navigation: Array<{ label: string; href: string }>;
  services: Array<{ title: string }>;
  footer: {
    quickLinksTitle: string;
    servicesTitle: string;
    contactTitle: string;
    whatsappCtaLabel: string;
    socialTitle: string;
    copyrightTemplate: string;
  };
  socialLinks: Array<{ label: string; href: string }>;
};

function sanitizePhone(value: string) {
  return value.replace(/[^\d+]/g, "");
}

function sanitizeWhatsapp(value: string) {
  const digits = value.replace(/\D/g, "");
  return digits.startsWith("91") ? digits : `91${digits}`;
}

export default function Footer({ clinic, navigation, services, footer, socialLinks }: FooterProps) {
  const year = String(new Date().getFullYear());
  const copyright = footer.copyrightTemplate.replace("[YEAR]", year).replace("[CLINIC_NAME]", clinic.name);

  return (
    <footer className="border-t border-slate-200 bg-white py-12">
      <div className="container-main grid gap-8 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Image src={clinic.logo} alt={clinic.name} width={54} height={54} className="rounded-lg" />
          <p className="mt-3 text-sm text-slate-700">{clinic.name}</p>
        </div>

        <div>
          <p className="text-sm font-semibold text-slate-900">{footer.quickLinksTitle}</p>
          <ul className="mt-3 space-y-2 text-sm text-slate-700">
            {navigation.map((item) => (
              <li key={item.label}>
                <a href={item.href} className="hover:text-blue-700">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold text-slate-900">{footer.servicesTitle}</p>
          <ul className="mt-3 space-y-2 text-sm text-slate-700">
            {services.slice(0, 6).map((service) => (
              <li key={service.title}>{service.title}</li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold text-slate-900">{footer.contactTitle}</p>
          <ul className="mt-3 space-y-2 text-sm text-slate-700">
            <li>
              <a href={`tel:${sanitizePhone(clinic.phone)}`} className="inline-flex items-center gap-2 hover:text-blue-700">
                <CallIcon className="h-3.5 w-3.5" />
                {clinic.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${clinic.email}`} className="hover:text-blue-700">
                {clinic.email}
              </a>
            </li>
            <li>
              <a
                href={`https://wa.me/${sanitizeWhatsapp(clinic.whatsapp)}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 hover:text-blue-700"
              >
                <WhatsAppIcon className="h-3.5 w-3.5" />
                {footer.whatsappCtaLabel}
              </a>
            </li>
          </ul>

          <p className="mt-4 text-sm font-semibold text-slate-900">{footer.socialTitle}</p>
          <ul className="mt-2 flex flex-wrap gap-3 text-sm">
            {socialLinks.map((item) => (
              <li key={item.label}>
                <a href={item.href} target="_blank" rel="noreferrer" className="text-slate-700 hover:text-blue-700">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container-main mt-8 border-t border-slate-200 pt-6 text-xs text-slate-500">{copyright}</div>
    </footer>
  );
}
