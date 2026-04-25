import Navbar from "@/components/Navbar";
import ContactHero from "@/components/ContactHero";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Contact Us | Tovirex",
  description: "Start a conversation with Tovirex. Tell us about your project and how we can support your marketing, branding, or communications efforts.",
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main>
        <ContactHero />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
