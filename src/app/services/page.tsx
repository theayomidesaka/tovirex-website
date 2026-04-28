import Navbar from "@/components/Navbar";
import ServicesHero from "@/components/ServicesHero";
import ServicesList from "@/components/ServicesList";
import Clients from "@/components/Clients";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Our Services | Tovirex",
  description: "Explore our integrated solutions designed to strengthen brands and improve communication effectiveness.",
  openGraph: {
    title: "Our Services | Tovirex",
    description: "Explore our integrated solutions designed to strengthen brands and improve communication effectiveness.",
    url: "/services",
  },
  twitter: {
    title: "Our Services | Tovirex",
    description: "Explore our integrated solutions designed to strengthen brands and improve communication effectiveness.",
  },
};

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main>
        <ServicesHero />
        <ServicesList />
        <Clients />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
