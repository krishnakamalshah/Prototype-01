import Script from "next/script";
import { clinicData } from "@/lib/clinic-data";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import AboutDoctor from "@/components/AboutDoctor";
import Services from "@/components/Services";
import SmileGallery from "@/components/SmileGallery";
import WhyChooseUs from "@/components/WhyChooseUs";
import Testimonials from "@/components/Testimonials";
import AppointmentSection from "@/components/AppointmentSection";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FloatingContactButtons from "@/components/FloatingContactButtons";

export default function HomePage() {
  const { clinic, seo } = clinicData;

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    name: clinic.name,
    image: `${seo.siteUrl}${clinic.heroImage}`,
    telephone: clinic.phone,
    email: clinic.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: clinic.address,
      addressLocality: clinic.city
    },
    url: seo.siteUrl,
    sameAs: clinicData.socialLinks.map((item) => item.href),
    description: seo.description
  };

  return (
    <>
      <Script
        id="local-business-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />

      <Header clinic={clinicData.clinic} navigation={clinicData.navigation} ui={clinicData.ui.header} />

      <main>
        <Hero clinic={clinicData.clinic} hero={clinicData.hero} />
        <TrustBar stats={clinicData.stats} />
        <AboutDoctor doctor={clinicData.doctor} title={clinicData.ui.about.title} />
        <Services ui={clinicData.ui.services} services={clinicData.services} whatsapp={clinicData.clinic.whatsapp} />
        <SmileGallery gallery={clinicData.gallery} ui={clinicData.ui.gallery} />
        <WhyChooseUs data={clinicData.whyChooseUs} />
        <Testimonials testimonials={clinicData.testimonials} />
        <AppointmentSection clinic={clinicData.clinic} appointment={clinicData.appointment} services={clinicData.services} />
        <Contact clinic={clinicData.clinic} contact={clinicData.contact} />
      </main>

      <Footer
        clinic={clinicData.clinic}
        navigation={clinicData.navigation}
        services={clinicData.services}
        footer={clinicData.footer}
        socialLinks={clinicData.socialLinks}
      />

      <FloatingContactButtons clinic={clinicData.clinic} ui={clinicData.ui.floatingCtas} />
    </>
  );
}
