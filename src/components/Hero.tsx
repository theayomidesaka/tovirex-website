import Link from "next/link";
import { ArrowRight, PlayCircle } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#F0F8FF] pt-24 pb-[4.375rem]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <h1 className="text-[2.5rem] leading-[1.1] md:text-5xl lg:text-[4rem] font-semibold tracking-tight text-gray-900 mb-6">
          Communicate with Clarity, <br className="hidden md:block" />
          Build with Strategy and <br className="hidden md:block" />
          Deliver with Impact.
        </h1>
        <p className="mt-6 text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed">
          We are a creative communications and digital marketing agency partnering
          with brands and organizations to deliver real impact.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full px-4 sm:px-0">
          <Link
            href="/contact"
            className="group flex w-full sm:w-auto justify-center items-center gap-2 bg-black hover:bg-gray-800 text-white font-medium px-8 py-3.5 rounded-full transition-all"
          >
            Get In Touch
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/portfolio"
            className="flex w-full sm:w-auto justify-center items-center gap-2 bg-white hover:bg-gray-50 text-black font-medium px-8 py-3.5 rounded-full border border-gray-200 shadow-sm transition-all"
          >
            <PlayCircle className="w-5 h-5 text-gray-600" />
            View Our Work
          </Link>
        </div>
      </div>

      {/* Abstract background shapes can go here if needed */}
    </section>
  );
}
