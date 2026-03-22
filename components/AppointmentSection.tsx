"use client";

import { FormEvent, useState } from "react";
import Image from "next/image";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { CalendarIcon, CallIcon } from "@/components/CtaIcons";

type AppointmentSectionProps = {
  clinic: {
    phone: string;
  };
  appointment: {
    title: string;
    subtitle: string;
    callCtaLabel: string;
    callCtaHint: string;
    imagePlaceholderLabel: string;
    collectionName: string;
    fields: {
      nameLabel: string;
      phoneLabel: string;
      dateLabel: string;
      serviceLabel: string;
      servicePlaceholder: string;
      submitLabel: string;
      submittingLabel: string;
    };
    successMessage: string;
    errorMessage: string;
  };
  services: Array<{ title: string }>;
};

type FormState = { name: string; phone: string; preferredDate: string; service: string };
const initialState: FormState = { name: "", phone: "", preferredDate: "", service: "" };

function sanitizePhone(value: string) {
  return value.replace(/[^\d+]/g, "");
}

function FieldIcon({ type }: { type: "name" | "phone" | "date" | "service" }) {
  const cls = "h-4 w-4 text-blue-600";

  if (type === "name") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={cls} aria-hidden="true">
        <circle cx="12" cy="8" r="3.5" />
        <path d="M5 19a7 7 0 0 1 14 0" />
      </svg>
    );
  }

  if (type === "phone") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={cls} aria-hidden="true">
        <path d="M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" />
        <path d="M10 17h4" />
      </svg>
    );
  }

  if (type === "date") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={cls} aria-hidden="true">
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M16 3v4M8 3v4M3 10h18" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={cls} aria-hidden="true">
      <path d="M4 7h16M7 12h10M10 17h4" />
    </svg>
  );
}

export default function AppointmentSection({ clinic, appointment, services }: AppointmentSectionProps) {
  const [form, setForm] = useState<FormState>(initialState);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setSuccess("");
    setError("");

    try {
      await addDoc(collection(db, appointment.collectionName), {
        ...form,
        createdAt: serverTimestamp()
      });
      setSuccess(appointment.successMessage);
      setForm(initialState);
    } catch {
      setError(appointment.errorMessage);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="appointment" className="py-8 md:py-16">
      <div className="container-main">
        <div className="overflow-hidden rounded-[1.45rem] border border-blue-100 bg-[linear-gradient(135deg,#f8fcff_0%,#ffffff_42%,#f4fcfa_100%)] shadow-[0_28px_62px_-46px_rgba(37,99,235,0.26)] md:rounded-[1.8rem]">
          <div className="grid gap-0 lg:grid-cols-[0.92fr_1.15fr]">
            <div className="relative border-b border-blue-100/80 p-4 sm:p-5 lg:border-b-0 lg:border-r lg:p-5">
              <div className="absolute -right-12 top-0 h-32 w-32 rounded-full bg-blue-100/70 blur-3xl" aria-hidden="true" />
              <div className="absolute -left-10 bottom-0 h-32 w-32 rounded-full bg-teal-100/70 blur-3xl" aria-hidden="true" />

              <div className="relative flex h-full items-center">
                <div className="w-full rounded-[1.35rem] border border-dashed border-blue-200 bg-white/75 p-3 shadow-[0_18px_40px_-34px_rgba(15,23,42,0.14)] sm:p-4">
                  <div className="relative aspect-[16/9.5] overflow-hidden rounded-[1rem] bg-[linear-gradient(135deg,#eef7ff_0%,#ffffff_50%,#eefbf7_100%)]">
                    <Image
                      src={appointment.imagePlaceholderLabel}
                      alt={appointment.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white/80 p-4 sm:p-5 lg:p-5">
              <div className="mb-4 max-w-xl">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-teal-600">Fast Booking</p>
                <h2 className="mt-1.5 text-[1.6rem] font-semibold tracking-tight text-slate-900 md:text-[2.05rem] md:leading-tight">{appointment.title}</h2>
                <p className="mt-1.5 text-sm leading-6 text-slate-600 md:text-[0.95rem] md:leading-6">{appointment.subtitle}</p>
              </div>

              <form onSubmit={onSubmit} className="grid gap-3 sm:grid-cols-2 sm:gap-3.5">
                <label className="group block sm:col-span-1" htmlFor="name">
                  <span className="mb-1.5 flex items-center gap-2 text-xs font-medium text-slate-700 sm:text-sm">
                    <FieldIcon type="name" />
                    {appointment.fields.nameLabel}
                  </span>
                  <input
                    id="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                    placeholder="Enter your full name"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-300 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-100 sm:rounded-2xl sm:px-4 sm:py-3"
                  />
                </label>

                <label className="group block sm:col-span-1" htmlFor="phone">
                  <span className="mb-1.5 flex items-center gap-2 text-xs font-medium text-slate-700 sm:text-sm">
                    <FieldIcon type="phone" />
                    {appointment.fields.phoneLabel}
                  </span>
                  <input
                    id="phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                    placeholder="Enter your phone number"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-300 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-100 sm:rounded-2xl sm:px-4 sm:py-3"
                  />
                </label>

                <label className="group block sm:col-span-1" htmlFor="preferredDate">
                  <span className="mb-1.5 flex items-center gap-2 text-xs font-medium text-slate-700 sm:text-sm">
                    <FieldIcon type="date" />
                    {appointment.fields.dateLabel}
                  </span>
                  <input
                    id="preferredDate"
                    type="date"
                    required
                    value={form.preferredDate}
                    onChange={(e) => setForm((p) => ({ ...p, preferredDate: e.target.value }))}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-300 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-100 sm:rounded-2xl sm:px-4 sm:py-3"
                  />
                </label>

                <label className="group block sm:col-span-1" htmlFor="service">
                  <span className="mb-1.5 flex items-center gap-2 text-xs font-medium text-slate-700 sm:text-sm">
                    <FieldIcon type="service" />
                    {appointment.fields.serviceLabel}
                  </span>
                  <select
                    id="service"
                    required
                    value={form.service}
                    onChange={(e) => setForm((p) => ({ ...p, service: e.target.value }))}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-300 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-100 sm:rounded-2xl sm:px-4 sm:py-3"
                  >
                    <option value="">{appointment.fields.servicePlaceholder}</option>
                    {services.map((service) => (
                      <option key={service.title} value={service.title}>
                        {service.title}
                      </option>
                    ))}
                  </select>
                </label>

                <div className="sm:col-span-2">
                  <div className="flex flex-col gap-2.5 md:flex-row md:items-center md:justify-between">
                    <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-row sm:flex-wrap">
                      <button
                        type="submit"
                        disabled={loading}
                        className="cta-base cta-book cta-sm w-full sm:w-auto"
                      >
                        <CalendarIcon />
                        {loading ? appointment.fields.submittingLabel : appointment.fields.submitLabel}
                      </button>

                      <a
                        href={`tel:${sanitizePhone(clinic.phone)}`}
                        className="cta-base cta-call cta-sm w-full sm:w-auto"
                      >
                        <CallIcon />
                        {appointment.callCtaLabel}
                      </a>
                    </div>

                    <p className="hidden max-w-xs text-sm leading-6 text-slate-500 md:block">{appointment.callCtaHint}</p>
                  </div>
                </div>

                {success && (
                  <p className="rounded-xl border border-emerald-100 bg-emerald-50 px-3.5 py-2.5 text-sm text-emerald-700 sm:col-span-2 sm:rounded-2xl sm:px-4 sm:py-3">
                    {success}
                  </p>
                )}
                {error && (
                  <p className="rounded-xl border border-red-100 bg-red-50 px-3.5 py-2.5 text-sm text-red-700 sm:col-span-2 sm:rounded-2xl sm:px-4 sm:py-3">
                    {error}
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
