import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function Work() {
  const projects = [
    {
      id: 1,
      image: "/images/work1.png",
      title: "Hungry Express",
      description: "Social media strategy for Hungry Express, a logistics and delivery service.",
    },
    {
      id: 2,
      image: "/images/work2.png",
      title: "Corporate Webinar",
      description: "Comprehensive digital campaign and branding for an international corporate webinar.",
    },
    {
      id: 3,
      image: "/images/work3.png",
      title: "App Launch Campaign",
      description: "Strategic rollout and digital marketing for a new mobile application launch.",
    },
    {
      id: 4,
      image: "/images/work4.png",
      title: "Leadership Summit",
      description: "Event branding and social media coverage for a global leadership summit.",
    },
    {
      id: 5,
      image: "/images/work5.png",
      title: "Digital Marketing",
      description: "Performance marketing and brand positioning strategy for a tech startup.",
    },
  ];

  return (
    <section id="work" className="py-24 bg-[#F0F8FF] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <span className="inline-block bg-[#00CCFF] text-white text-xs font-bold capitalize tracking-normal pt-[0.9375rem] pb-[0.9375rem] pl-[1.3125rem] pr-[5.625rem] rounded-full mb-6 shadow-[inset_0_-5.78px_11.5px_rgba(255,255,255,0.36)]">
            Selected Work
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
            A snapshot of work delivered across branding, digital communication, and content production.
          </h2>
        </div>

        <Link
          href="/portfolio"
          className="inline-flex items-center justify-center bg-black hover:bg-gray-800 text-white font-medium px-6 py-3 rounded-full transition-colors whitespace-nowrap"
        >
          View Portfolio &rarr;
        </Link>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex overflow-x-auto gap-6 pb-8 snap-x snap-mandatory [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          {projects.map((project) => (
            <div key={project.id} className="shrink-0 w-[85vw] sm:w-[320px] lg:w-[380px] snap-start group relative rounded-2xl overflow-hidden aspect-[3/4] bg-gray-200 shadow-sm cursor-pointer">
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute bottom-0 left-0 right-0 h-[80%] bg-[#0A0A0A]/50 rounded-t-[1.5rem] rounded-b-2xl opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-all duration-300 backdrop-blur-[5px]">
                <div className="absolute top-6 right-6 w-12 h-12 rounded-full border border-white flex items-center justify-center transition-transform duration-300 translate-y-0 lg:translate-y-4 lg:group-hover:translate-y-0">
                  <ArrowUpRight className="w-5 h-5 text-white" />
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-0 lg:translate-y-8 lg:group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-white text-2xl font-semibold mb-2">{project.title}</h3>
                  <p className="text-white/90 text-sm leading-relaxed">{project.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
