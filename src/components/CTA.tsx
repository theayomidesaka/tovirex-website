import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section id="contact" className="relative py-24 bg-[#011116] text-white overflow-hidden">
      {/* Grid Pattern Background */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.2) 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <h2 className="text-3xl md:text-[3rem] font-semibold mb-6 lg:whitespace-nowrap">
          Let&apos;s Build Communication That Works
        </h2>

        <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto">
          If you are looking to amplify your brand&apos;s voice and connect with your audience on a deeper level, we are here to help.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="mailto:hello@tovirex.com"
            className="flex items-center gap-2 bg-tovirex-cyan hover:bg-tovirex-cyan-dark text-black font-semibold px-8 py-3.5 rounded-full transition-colors w-full sm:w-auto justify-center"
          >
            Contact Us
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="#services"
            className="flex items-center gap-2 bg-white hover:bg-gray-100 text-black font-semibold px-8 py-3.5 rounded-full transition-colors w-full sm:w-auto justify-center"
          >
            View Our Work
          </Link>
        </div>
      </div>
    </section>
  );
}
