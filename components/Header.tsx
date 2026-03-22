"use client";

import { useState } from "react";
import Image from "next/image";
import { CallIcon, WhatsAppIcon } from "@/components/CtaIcons";

type HeaderProps = {
  clinic: {
    name: string;
    phone: string;
    whatsapp: string;
    logo: string;
  };
  navigation: Array<{ label: string; href: string }>;
  ui: {
    callNowLabel: string;
    whatsappLabel: string;
    menuOpenLabel: string;
    menuCloseLabel: string;
  };
};

function sanitizePhone(value: string) {
  return value.replace(/[^\d+]/g, "");
}

function sanitizeWhatsapp(value: string) {
  const digits = value.replace(/\D/g, "");
  return digits.startsWith("91") ? digits : `91${digits}`;
}

export default function Header({ clinic, navigation, ui }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur">
      <div className="container-main flex h-20 items-center justify-between gap-4">
        <a href="#home" className="flex items-center gap-3">
          <Image src={clinic.logo} alt={clinic.name} width={44} height={44} className="rounded-lg" />
          <span className="text-sm font-semibold text-slate-900 sm:text-base">{clinic.name}</span>
        </a>

        <nav className="hidden items-center gap-6 lg:flex">
          {navigation.map((item) => (
            <a key={item.label} href={item.href} className="text-sm font-medium text-slate-700 hover:text-blue-600">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <a href={`tel:${sanitizePhone(clinic.phone)}`} className="cta-base cta-call cta-sm">
            <CallIcon />
            {ui.callNowLabel}
          </a>
          <a
            href={`https://wa.me/${sanitizeWhatsapp(clinic.whatsapp)}`}
            target="_blank"
            rel="noreferrer"
            className="cta-base cta-whatsapp cta-sm"
          >
            <WhatsAppIcon />
            {ui.whatsappLabel}
          </a>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-300 text-slate-700 lg:hidden"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? ui.menuCloseLabel : ui.menuOpenLabel}
        >
          <span className="text-xl leading-none">{isOpen ? "X" : "="}</span>
        </button>
      </div>

      {isOpen && (
        <div className="border-t border-slate-200 bg-white lg:hidden">
          <nav className="container-main flex flex-col gap-3 py-4">
            {navigation.map((item) => (
              <a key={item.label} href={item.href} className="text-sm font-medium text-slate-700" onClick={() => setIsOpen(false)}>
                {item.label}
              </a>
            ))}
            <div className="mt-2 flex gap-2">
              <a href={`tel:${sanitizePhone(clinic.phone)}`} className="cta-base cta-call cta-sm">
                <CallIcon className="h-3.5 w-3.5" />
                {ui.callNowLabel}
              </a>
              <a
                href={`https://wa.me/${sanitizeWhatsapp(clinic.whatsapp)}`}
                target="_blank"
                rel="noreferrer"
                className="cta-base cta-whatsapp cta-sm"
              >
                <WhatsAppIcon className="h-3.5 w-3.5" />
                {ui.whatsappLabel}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

