import { CallIcon, WhatsAppIcon } from "@/components/CtaIcons";

type FloatingContactButtonsProps = {
  clinic: {
    phone: string;
    whatsapp: string;
  };
  ui: {
    callLabel: string;
    whatsappLabel: string;
  };
};

function sanitizePhone(value: string) {
  return value.replace(/[^\d+]/g, "");
}

function sanitizeWhatsapp(value: string) {
  const digits = value.replace(/\D/g, "");
  return digits.startsWith("91") ? digits : `91${digits}`;
}

export default function FloatingContactButtons({ clinic, ui }: FloatingContactButtonsProps) {
  return (
    <div className="fixed bottom-5 right-4 z-[70] flex flex-col gap-3 sm:bottom-6 sm:right-6">
      <a
        href={`https://wa.me/${sanitizeWhatsapp(clinic.whatsapp)}`}
        target="_blank"
        rel="noreferrer"
        aria-label={ui.whatsappLabel}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_18px_35px_-18px_rgba(37,211,102,0.75)] transition hover:scale-105 hover:shadow-[0_22px_40px_-18px_rgba(37,211,102,0.8)]"
      >
        <WhatsAppIcon className="h-7 w-7" />
      </a>
      <a
        href={`tel:${sanitizePhone(clinic.phone)}`}
        aria-label={ui.callLabel}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#1f7aec] text-white shadow-[0_18px_35px_-18px_rgba(31,122,236,0.75)] transition hover:scale-105 hover:shadow-[0_22px_40px_-18px_rgba(31,122,236,0.8)]"
      >
        <CallIcon className="h-7 w-7" />
      </a>
    </div>
  );
}
