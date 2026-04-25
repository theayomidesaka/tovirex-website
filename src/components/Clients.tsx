import Image from "next/image";

export default function Clients() {
  const clientLogos = [
    { name: "Starguide", logo: "/images/starguide.png" },
    { name: "Olive Tree Tour", logo: "/images/olivetreetour.png" },
    { name: "Interswitch", logo: "/images/interswitch.png" },
    { name: "Orizin", logo: "/images/orizin.png" },
    { name: "Mimic", logo: "/images/mimic.png" },
    { name: "Astanolu", logo: "/images/astanolu.png" },
    { name: "Second Coming", logo: "/images/secondcoming.png" },
    { name: "Olub", logo: "/images/olub.png" },
    { name: "TL", logo: "/images/tl.png" },
    { name: "BM", logo: "/images/bm.png" },
  ];

  return (
    <section className="py-20 bg-[#F0F8FF] border-b border-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="inline-block bg-[#00CCFF] text-[#FFFFFF] text-xs font-bold capitalize tracking-wider pt-[0.9375rem] pb-[0.9375rem] pl-[1.25rem] pr-[5.625rem] rounded-full mb-8 shadow-[inset_0_-5.78px_11.56px_rgba(255,255,255,0.64)]">
          Clients
        </span>

        <h3 className="text-[2.5rem] font-bold text-gray-900 mb-12 leading-tight">
          Trusted by Organisations Across Sectors
        </h3>
      </div>

      <div className="relative w-full overflow-hidden mt-8 flex group">
        <div className="flex animate-marquee shrink-0 gap-[0.225rem] pr-[0.225rem] items-center group-hover:[animation-play-state:paused]">
          {clientLogos.map((client, idx) => (
            <div key={`first-${idx}`} className="flex items-center justify-center shrink-0 w-24 md:w-32 grayscale hover:grayscale-0 transition-all duration-300 opacity-60 hover:opacity-100">
              <div className="relative w-full h-16 md:h-20">
                <Image src={client.logo} alt={client.name} fill className="object-contain" />
              </div>
            </div>
          ))}
        </div>
        <div className="flex animate-marquee shrink-0 gap-[0.225rem] pr-[0.225rem] items-center group-hover:[animation-play-state:paused]" aria-hidden="true">
          {clientLogos.map((client, idx) => (
            <div key={`second-${idx}`} className="flex items-center justify-center shrink-0 w-24 md:w-32 grayscale hover:grayscale-0 transition-all duration-300 opacity-60 hover:opacity-100">
              <div className="relative w-full h-16 md:h-20">
                <Image src={client.logo} alt={client.name} fill className="object-contain" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
