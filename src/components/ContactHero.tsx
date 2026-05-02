import Image from "next/image";

export default function ContactHero() {
  return (
    <section className="relative pt-[3rem] pb-0 bg-[#EFF8FF] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
        
        {/* Text Content */}
        <div className="max-w-xl md:w-1/2 lg:max-w-none lg:w-auto pt-10 pb-0 md:pb-20">
          <h1 className="text-4xl md:text-[3rem] font-semibold text-gray-900 mb-6 tracking-tight leading-tight lg:whitespace-nowrap">
            Let&apos;s Start a Conversation
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            If you are looking for a strategic partner to support your marketing, branding, or communications efforts, we would be glad to hear from you.
          </p>
        </div>

        {/* Featured Image */}
        <div className="md:w-1/2 flex justify-center md:justify-end mt-4 md:mt-0 relative h-[400px] w-full">
          {/* Subtle glow behind image */}
          <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[#00CCFF]/20 blur-[80px] rounded-full pointer-events-none" />
          
          <div className="relative w-full max-w-[500px] h-full">
            <Image
              src="/images/contact-hero-image.png"
              alt="Customer Support Representative"
              fill
              className="object-contain object-bottom drop-shadow-2xl z-10"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
          </div>
        </div>

      </div>
    </section>
  );
}
