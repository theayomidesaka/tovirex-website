import Navbar from "@/components/Navbar";
import AboutHero from "@/components/AboutHero";
import CoreValues from "@/components/CoreValues";
import Approach from "@/components/Approach";
import Clients from "@/components/Clients";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export const metadata = {
  title: "About Us | Tovirex",
  description: "Learn about Tovirex, our mission, vision, and core values.",
  openGraph: {
    title: "About Us | Tovirex",
    description: "Learn about Tovirex, our mission, vision, and core values.",
    url: "/about",
  },
  twitter: {
    title: "About Us | Tovirex",
    description: "Learn about Tovirex, our mission, vision, and core values.",
  },
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>
        <AboutHero />
        <CoreValues />
        <Approach />
        <Clients />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
