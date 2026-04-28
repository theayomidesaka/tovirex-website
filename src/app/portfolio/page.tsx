import Navbar from "@/components/Navbar";
import PortfolioHero from "@/components/PortfolioHero";
import PortfolioGallery from "@/components/PortfolioGallery";
import Clients from "@/components/Clients";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Portfolio | Tovirex",
  description: "Discover a diverse showcase of our strategy, digital, and media expertise, crafted for outstanding organizations.",
  openGraph: {
    title: "Portfolio | Tovirex",
    description: "Discover a diverse showcase of our strategy, digital, and media expertise, crafted for outstanding organizations.",
    url: "/portfolio",
  },
  twitter: {
    title: "Portfolio | Tovirex",
    description: "Discover a diverse showcase of our strategy, digital, and media expertise, crafted for outstanding organizations.",
  },
};

export default function PortfolioPage() {
  return (
    <>
      <Navbar />
      <main>
        <PortfolioHero />
        <PortfolioGallery />
        <Clients />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
