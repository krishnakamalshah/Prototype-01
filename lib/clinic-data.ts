import rawClinicData from "@/data/clinic-data.json";

type AnyRecord = Record<string, unknown>;
export type ClinicData = {
  clinic: {
    name: string;
    city: string;
    phone: string;
    whatsapp: string;
    logo: string;
    heroImage: string;
    address: string;
    email: string;
    mapEmbed: string;
  };
  seo: {
    title: string;
    description: string;
    keywords: string[];
    siteUrl: string;
    openGraphImage: string;
  };
  navigation: Array<{ label: string; href: string }>;
  hero: {
    h1Template: string;
    subheadline: string;
    trustSentence: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
    badges: string[];
  };
  stats: Array<{ label: string; value: string; icon: string }>;
  doctor: {
    name: string;
    lastName: string;
    experience: string;
    qualification: string;
    image: string;
    bio: string;
  };
  services: Array<{ title: string; description: string; icon: string; image: string }>;
  gallery: {
    title: string;
    caption: string;
    ctaLabel: string;
    items: Array<{ beforeImage: string; afterImage: string; alt: string }>;
  };
  whyChooseUs: {
    eyebrow: string;
    title: string;
    subtitle: string;
    panelTitle: string;
    panelDescription: string;
    ctaLabel: string;
    ctaHref: string;
    items: Array<{ title: string; description: string; icon: string }>;
  };
  testimonials: {
    title: string;
    subtitle: string;
    summary: {
      eyebrow: string;
      businessName: string;
      platform: string;
      reviewCountText: string;
      averageRatingText: string;
      badgeLabel: string;
      note: string;
      poweredByText: string;
      ctaLabel: string;
      reviewUrl: string;
    };
    autoplayMs: number;
    reviews: Array<{ name: string; rating: number; review: string }>;
    videoTitle: string;
    videos: Array<{ title: string; youtubeEmbedUrl: string }>;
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
  contact: {
    title: string;
    addressLabel: string;
    phoneLabel: string;
    emailLabel: string;
  };
  footer: {
    quickLinksTitle: string;
    servicesTitle: string;
    contactTitle: string;
    whatsappCtaLabel: string;
    socialTitle: string;
    copyrightTemplate: string;
  };
  socialLinks: Array<{ label: string; href: string }>;
  ui: {
    header: {
      callNowLabel: string;
      whatsappLabel: string;
      menuOpenLabel: string;
      menuCloseLabel: string;
    };
    floatingCtas: {
      callLabel: string;
      whatsappLabel: string;
    };
    about: { title: string };
    services: {
      title: string;
      allPageTitle: string;
      ctaTitle: string;
      ctaLabel: string;
      ctaHref: string;
      cardCtaLabel: string;
      whatsappMessageTemplate: string;
      previewCount: number;
    };
    gallery: { viewCaseLabel: string; closeLabel: string };
  };
};

function fail(path: string, expected: string, received: unknown): never {
  const actual = Array.isArray(received) ? "array" : received === null ? "null" : typeof received;
  throw new Error(`Invalid clinic-data.json at "${path}": expected ${expected}, got ${actual}`);
}

function isRecord(value: unknown): value is AnyRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function asRecord(value: unknown, path: string): AnyRecord {
  if (!isRecord(value)) fail(path, "object", value);
  return value;
}

function asString(value: unknown, path: string): string {
  if (typeof value !== "string" || value.trim().length === 0) fail(path, "non-empty string", value);
  return value;
}

function asStringArray(value: unknown, path: string): string[] {
  if (!Array.isArray(value)) fail(path, "string[]", value);
  return value.map((item, index) => asString(item, `${path}[${index}]`));
}

function asObjectArray(value: unknown, path: string): AnyRecord[] {
  if (!Array.isArray(value)) fail(path, "object[]", value);
  return value.map((item, index) => asRecord(item, `${path}[${index}]`));
}

function requireString(record: AnyRecord, key: string, path: string): string {
  return asString(record[key], `${path}.${key}`);
}

function validateClinicData(data: unknown): ClinicData {
  const root = asRecord(data, "root");

  const clinic = asRecord(root.clinic, "clinic");
  requireString(clinic, "name", "clinic");
  requireString(clinic, "city", "clinic");
  requireString(clinic, "phone", "clinic");
  requireString(clinic, "whatsapp", "clinic");
  requireString(clinic, "logo", "clinic");
  requireString(clinic, "heroImage", "clinic");
  requireString(clinic, "address", "clinic");
  requireString(clinic, "email", "clinic");
  requireString(clinic, "mapEmbed", "clinic");

  const seo = asRecord(root.seo, "seo");
  requireString(seo, "title", "seo");
  requireString(seo, "description", "seo");
  asStringArray(seo.keywords, "seo.keywords");
  requireString(seo, "siteUrl", "seo");
  requireString(seo, "openGraphImage", "seo");

  asObjectArray(root.navigation, "navigation").forEach((item, i) => {
    requireString(item, "label", `navigation[${i}]`);
    requireString(item, "href", `navigation[${i}]`);
  });

  const hero = asRecord(root.hero, "hero");
  requireString(hero, "h1Template", "hero");
  requireString(hero, "subheadline", "hero");
  requireString(hero, "trustSentence", "hero");
  requireString(hero, "primaryCtaLabel", "hero");
  requireString(hero, "secondaryCtaLabel", "hero");
  asStringArray(hero.badges, "hero.badges");

  asObjectArray(root.stats, "stats").forEach((item, i) => {
    requireString(item, "label", `stats[${i}]`);
    requireString(item, "value", `stats[${i}]`);
    requireString(item, "icon", `stats[${i}]`);
  });

  const doctor = asRecord(root.doctor, "doctor");
  requireString(doctor, "name", "doctor");
  requireString(doctor, "lastName", "doctor");
  requireString(doctor, "experience", "doctor");
  requireString(doctor, "qualification", "doctor");
  requireString(doctor, "image", "doctor");
  requireString(doctor, "bio", "doctor");

  asObjectArray(root.services, "services").forEach((item, i) => {
    requireString(item, "title", `services[${i}]`);
    requireString(item, "description", `services[${i}]`);
    requireString(item, "icon", `services[${i}]`);
    requireString(item, "image", `services[${i}]`);
  });

  const gallery = asRecord(root.gallery, "gallery");
  requireString(gallery, "title", "gallery");
  requireString(gallery, "caption", "gallery");
  requireString(gallery, "ctaLabel", "gallery");
  asObjectArray(gallery.items, "gallery.items").forEach((item, i) => {
    requireString(item, "beforeImage", `gallery.items[${i}]`);
    requireString(item, "afterImage", `gallery.items[${i}]`);
    requireString(item, "alt", `gallery.items[${i}]`);
  });

  const why = asRecord(root.whyChooseUs, "whyChooseUs");
  requireString(why, "eyebrow", "whyChooseUs");
  requireString(why, "title", "whyChooseUs");
  requireString(why, "subtitle", "whyChooseUs");
  requireString(why, "panelTitle", "whyChooseUs");
  requireString(why, "panelDescription", "whyChooseUs");
  requireString(why, "ctaLabel", "whyChooseUs");
  requireString(why, "ctaHref", "whyChooseUs");
  asObjectArray(why.items, "whyChooseUs.items").forEach((item, i) => {
    requireString(item, "title", `whyChooseUs.items[${i}]`);
    requireString(item, "description", `whyChooseUs.items[${i}]`);
    requireString(item, "icon", `whyChooseUs.items[${i}]`);
  });

  const testimonials = asRecord(root.testimonials, "testimonials");
  requireString(testimonials, "title", "testimonials");
  requireString(testimonials, "subtitle", "testimonials");
  requireString(testimonials, "videoTitle", "testimonials");
  const testimonialsSummary = asRecord(testimonials.summary, "testimonials.summary");
  requireString(testimonialsSummary, "eyebrow", "testimonials.summary");
  requireString(testimonialsSummary, "businessName", "testimonials.summary");
  requireString(testimonialsSummary, "platform", "testimonials.summary");
  requireString(testimonialsSummary, "reviewCountText", "testimonials.summary");
  requireString(testimonialsSummary, "averageRatingText", "testimonials.summary");
  requireString(testimonialsSummary, "badgeLabel", "testimonials.summary");
  requireString(testimonialsSummary, "note", "testimonials.summary");
  requireString(testimonialsSummary, "poweredByText", "testimonials.summary");
  requireString(testimonialsSummary, "ctaLabel", "testimonials.summary");
  requireString(testimonialsSummary, "reviewUrl", "testimonials.summary");
  if (typeof testimonials.autoplayMs !== "number" || !Number.isFinite(testimonials.autoplayMs) || testimonials.autoplayMs < 2500) {
    fail("testimonials.autoplayMs", "number >= 2500", testimonials.autoplayMs);
  }
  asObjectArray(testimonials.reviews, "testimonials.reviews").forEach((item, i) => {
    requireString(item, "name", `testimonials.reviews[${i}]`);
    if (typeof item.rating !== "number") fail(`testimonials.reviews[${i}].rating`, "number", item.rating);
    requireString(item, "review", `testimonials.reviews[${i}]`);
  });
  asObjectArray(testimonials.videos, "testimonials.videos").forEach((item, i) => {
    requireString(item, "title", `testimonials.videos[${i}]`);
    requireString(item, "youtubeEmbedUrl", `testimonials.videos[${i}]`);
  });

  const appointment = asRecord(root.appointment, "appointment");
  requireString(appointment, "title", "appointment");
  requireString(appointment, "subtitle", "appointment");
  requireString(appointment, "callCtaLabel", "appointment");
  requireString(appointment, "callCtaHint", "appointment");
  requireString(appointment, "imagePlaceholderLabel", "appointment");
  requireString(appointment, "collectionName", "appointment");
  requireString(appointment, "successMessage", "appointment");
  requireString(appointment, "errorMessage", "appointment");
  const fields = asRecord(appointment.fields, "appointment.fields");
  requireString(fields, "nameLabel", "appointment.fields");
  requireString(fields, "phoneLabel", "appointment.fields");
  requireString(fields, "dateLabel", "appointment.fields");
  requireString(fields, "serviceLabel", "appointment.fields");
  requireString(fields, "servicePlaceholder", "appointment.fields");
  requireString(fields, "submitLabel", "appointment.fields");
  requireString(fields, "submittingLabel", "appointment.fields");

  const contact = asRecord(root.contact, "contact");
  requireString(contact, "title", "contact");
  requireString(contact, "addressLabel", "contact");
  requireString(contact, "phoneLabel", "contact");
  requireString(contact, "emailLabel", "contact");

  const footer = asRecord(root.footer, "footer");
  requireString(footer, "quickLinksTitle", "footer");
  requireString(footer, "servicesTitle", "footer");
  requireString(footer, "contactTitle", "footer");
  requireString(footer, "whatsappCtaLabel", "footer");
  requireString(footer, "socialTitle", "footer");
  requireString(footer, "copyrightTemplate", "footer");

  asObjectArray(root.socialLinks, "socialLinks").forEach((item, i) => {
    requireString(item, "label", `socialLinks[${i}]`);
    requireString(item, "href", `socialLinks[${i}]`);
  });

  const ui = asRecord(root.ui, "ui");
  const uiHeader = asRecord(ui.header, "ui.header");
  requireString(uiHeader, "callNowLabel", "ui.header");
  requireString(uiHeader, "whatsappLabel", "ui.header");
  requireString(uiHeader, "menuOpenLabel", "ui.header");
  requireString(uiHeader, "menuCloseLabel", "ui.header");

  const uiFloatingCtas = asRecord(ui.floatingCtas, "ui.floatingCtas");
  requireString(uiFloatingCtas, "callLabel", "ui.floatingCtas");
  requireString(uiFloatingCtas, "whatsappLabel", "ui.floatingCtas");

  const uiAbout = asRecord(ui.about, "ui.about");
  requireString(uiAbout, "title", "ui.about");

  const uiServices = asRecord(ui.services, "ui.services");
  requireString(uiServices, "title", "ui.services");
  requireString(uiServices, "allPageTitle", "ui.services");
  requireString(uiServices, "ctaTitle", "ui.services");
  requireString(uiServices, "ctaLabel", "ui.services");
  requireString(uiServices, "ctaHref", "ui.services");
  requireString(uiServices, "cardCtaLabel", "ui.services");
  requireString(uiServices, "whatsappMessageTemplate", "ui.services");
  if (typeof uiServices.previewCount !== "number" || !Number.isFinite(uiServices.previewCount) || uiServices.previewCount < 1) {
    fail("ui.services.previewCount", "number >= 1", uiServices.previewCount);
  }

  const uiGallery = asRecord(ui.gallery, "ui.gallery");
  requireString(uiGallery, "viewCaseLabel", "ui.gallery");
  requireString(uiGallery, "closeLabel", "ui.gallery");

  return root as unknown as ClinicData;
}

export const clinicData = validateClinicData(rawClinicData);
