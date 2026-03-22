import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Services from "@/components/Services";
import { clinicData } from "@/lib/clinic-data";

function toPageHref(href: string) {
  if (!href.startsWith("#")) return href;
  if (href === "#home") return "/";
  if (href === "#services") return "/services";
  return `/${href}`;
}

export default function ServicesPage() {
  const navigation = clinicData.navigation.map((item) => ({
    ...item,
    href: toPageHref(item.href)
  }));

  return (
    <>
      <Header clinic={clinicData.clinic} navigation={navigation} ui={clinicData.ui.header} />

      <main>
        <Services
          ui={clinicData.ui.services}
          services={clinicData.services}
          whatsapp={clinicData.clinic.whatsapp}
          mode="all"
          titleOverride={clinicData.ui.services.allPageTitle}
        />
      </main>

      <Footer
        clinic={clinicData.clinic}
        navigation={navigation}
        services={clinicData.services}
        footer={clinicData.footer}
        socialLinks={clinicData.socialLinks}
      />
    </>
  );
}
