"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRightIcon, CalendarIcon } from "@/components/CtaIcons";

type SmileGalleryProps = {
  gallery: {
    title: string;
    caption: string;
    ctaLabel: string;
    items: Array<{ beforeImage: string; afterImage: string; alt: string }>;
  };
  ui: {
    viewCaseLabel: string;
    closeLabel: string;
  };
};

export default function SmileGallery({ gallery, ui }: SmileGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section id="smile-gallery" className="py-14 md:py-20">
      <div className="container-main">
        <h2 className="section-title">{gallery.title}</h2>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {gallery.items.map((item, index) => (
            <article key={`${item.alt}-${index}`} className="card">
              <div className="grid gap-3 sm:grid-cols-2">
                <Image src={item.beforeImage} alt={`${item.alt} before`} width={900} height={700} className="rounded-xl" />
                <Image src={item.afterImage} alt={`${item.alt} after`} width={900} height={700} className="rounded-xl" />
              </div>
              <p className="mt-3 text-sm font-medium text-slate-700">{gallery.caption}</p>
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                className="cta-base cta-neutral cta-sm mt-4"
              >
                <ArrowRightIcon />
                {ui.viewCaseLabel}
              </button>
            </article>
          ))}
        </div>

        <div className="mt-8">
          <a href="#appointment" className="cta-base cta-book cta-md">
            <CalendarIcon />
            {gallery.ctaLabel}
          </a>
        </div>
      </div>

      {activeIndex !== null && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/80 p-4" role="dialog" aria-modal="true">
          <div className="w-full max-w-5xl rounded-2xl bg-white p-4 shadow-2xl">
            <div className="mb-3 flex items-center justify-between">
              <p className="font-semibold text-slate-900">{gallery.caption}</p>
              <button type="button" className="rounded-md border border-slate-300 px-3 py-1 text-sm" onClick={() => setActiveIndex(null)}>
                {ui.closeLabel}
              </button>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              <Image src={gallery.items[activeIndex].beforeImage} alt="Before result" width={1200} height={900} className="rounded-lg" />
              <Image src={gallery.items[activeIndex].afterImage} alt="After result" width={1200} height={900} className="rounded-lg" />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

