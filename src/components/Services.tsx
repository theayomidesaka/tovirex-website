import Image from "next/image";
import { Sparkles, BarChart, Video, Radio, Users } from "lucide-react";

export default function Services() {
  return (
    <section id="services" className="pt-0 pb-24 bg-gradient-to-b from-[#EFF8FF] to-[#00CCFF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 md:grid-cols-10 gap-6">
          {/* About Us Card */}
          <div className="bg-gradient-to-br from-white from-50% to-[#00CCFF]/40 rounded-3xl p-8 md:p-[3.375rem] md:col-span-7 shadow-sm flex flex-col justify-center">
            <span className="bg-[#00CCFF] text-[#FFFFFF] text-xs font-bold capitalize tracking-wider py-[0.9375rem] pl-[1.25rem] pr-[5.625rem] rounded-full self-start mb-6 shadow-[inset_0_-5.78px_11.56px_rgba(255,255,255,0.64)]">
              What We Do
            </span>
            <h2 className="text-2xl md:text-3xl font-medium text-gray-900 leading-tight">
              We provide integrated marketing and communications services designed to
              strengthen visibility, shape perception, and drive meaningful results.
            </h2>
          </div>

          {/* Branding Card */}
          <div className="relative h-80 md:h-full md:min-h-[300px] rounded-3xl overflow-hidden md:col-span-3 group">
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent z-10" />
            <Image
              src="/images/branding.png"
              alt="Branding"
              fill
              sizes="(max-width: 768px) 100vw, 30vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute top-6 left-6 z-20 bg-tovirex-cyan p-2 rounded-full">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div className="absolute bottom-6 left-6 z-20 text-white pr-6">
              <h3 className="text-2xl font-bold mb-2">Branding</h3>
              <p className="text-gray-200 text-sm md:text-base max-w-md">
                We develop robust branding strategies that create lasting impressions and build strong brand equity.
              </p>
            </div>
          </div>

          {/* Marketing Strategy Card */}
          <div className="relative h-80 rounded-3xl overflow-hidden md:col-span-6 group">
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10" />
            <Image
              src="/images/marketing.png"
              alt="Marketing Strategy"
              fill
              sizes="(max-width: 768px) 100vw, 60vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute top-6 left-6 z-20 bg-tovirex-cyan p-2 rounded-full">
              <BarChart className="w-5 h-5 text-white" />
            </div>
            <div className="absolute bottom-6 left-6 z-20 text-white pr-6">
              <h3 className="text-2xl font-bold mb-2">Marketing Strategy</h3>
              <p className="text-gray-200 text-sm">
                Data-driven approaches to reach your target audience and maximize ROI.
              </p>
            </div>
          </div>

          {/* Digital Media Card */}
          <div className="relative h-80 rounded-3xl overflow-hidden md:col-span-4 group">
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10" />
            <Image
              src="/images/digital_media.png"
              alt="Digital Media & Content"
              fill
              sizes="(max-width: 768px) 100vw, 40vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute top-6 left-6 z-20 bg-tovirex-cyan p-2 rounded-full">
              <Video className="w-5 h-5 text-white" />
            </div>
            <div className="absolute bottom-6 left-6 z-20 text-white pr-6">
              <h3 className="text-xl font-bold mb-2">Digital Media & Content</h3>
              <p className="text-gray-200 text-sm">
                Engaging content that tells your story.
              </p>
            </div>
          </div>

          {/* Integrated Comms Card */}
          <div className="relative h-80 rounded-3xl overflow-hidden md:col-span-4 group">
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10" />
            <Image
              src="/images/integrated.png"
              alt="Integrated Communications"
              fill
              sizes="(max-width: 768px) 100vw, 40vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute top-6 left-6 z-20 bg-tovirex-cyan p-2 rounded-full">
              <Radio className="w-5 h-5 text-white" />
            </div>
            <div className="absolute bottom-6 left-6 z-20 text-white pr-6">
              <h3 className="text-xl font-bold mb-2">Integrated Comms</h3>
              <p className="text-gray-200 text-sm">
                Seamless messaging across all channels.
              </p>
            </div>
          </div>

          {/* PR Card */}
          <div className="relative h-80 rounded-3xl overflow-hidden md:col-span-6 group">
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10" />
            <Image
              src="/images/pr.png"
              alt="Public Relations"
              fill
              sizes="(max-width: 768px) 100vw, 60vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute top-6 left-6 z-20 bg-tovirex-cyan p-2 rounded-full">
              <Users className="w-5 h-5 text-white" />
            </div>
            <div className="absolute bottom-6 left-6 z-20 text-white pr-6">
              <h3 className="text-2xl font-bold mb-2">Public Relations</h3>
              <p className="text-gray-200 text-sm">
                Building and maintaining a positive public image and strong media relations.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
