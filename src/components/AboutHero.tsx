import { Megaphone, Eye, Target } from "lucide-react";

export default function AboutHero() {
  return (
    <section className="relative pt-24 pb-10 md:pb-20 bg-gradient-to-b from-[#EFF8FF] to-[#bcebff] overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80vw] max-w-[1000px] h-[600px] bg-white/40 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <h1 className="text-4xl md:text-5xl lg:text-[3.5rem] font-semibold text-center text-gray-900 mb-20 tracking-tight">
          About Tovirex
        </h1>

        <div className="flex flex-col gap-8 md:gap-12 max-w-5xl mx-auto">
          
          {/* Who We Are */}
          <div className="grid grid-cols-5 md:grid-cols-3 gap-4 md:gap-6 items-stretch">
            <div className="col-span-1 md:col-span-1 bg-[#011116] rounded-2xl md:rounded-[2rem] flex items-center justify-center relative overflow-hidden group shadow-lg md:min-h-[250px]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,204,255,0.15)_0%,transparent_70%)]" />
              <Megaphone className="w-8 h-8 md:w-12 md:h-12 text-[#00CCFF] relative z-10 transition-transform duration-500 group-hover:scale-110" />
            </div>
            <div className="col-span-4 md:col-span-2 bg-white rounded-2xl md:rounded-[2rem] p-6 md:p-12 shadow-sm flex flex-col justify-center relative overflow-hidden">
              <div className="absolute -right-10 -bottom-10 opacity-5 pointer-events-none">
                <svg width="200" height="200" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><circle cx="12" cy="12" r="10"/></svg>
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2 md:mb-4">Who We Are</h3>
              <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                We are a creative communications and digital marketing agency partnering with brands and organizations to deliver real impact. Our expertise spans across multiple domains including strategy, content creation, digital marketing, and public relations.
              </p>
            </div>
          </div>

          {/* Vision */}
          <div className="grid grid-cols-5 md:grid-cols-3 gap-4 md:gap-6 items-stretch">
            <div className="col-span-4 md:col-span-2 bg-white rounded-2xl md:rounded-[2rem] p-6 md:p-12 shadow-sm flex flex-col justify-center order-2 md:order-1 relative overflow-hidden">
              <div className="absolute -right-10 -bottom-10 opacity-5 pointer-events-none">
                <svg width="200" height="200" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><path d="M2 12C2 12 5 5 12 5C19 5 22 12 22 12C22 12 19 19 12 19C5 19 2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2 md:mb-4">Vision</h3>
              <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                To be the leading marketing communications agency that empowers organizations to achieve their highest potential through innovative and strategic communication solutions.
              </p>
            </div>
            <div className="col-span-1 md:col-span-1 bg-[#011116] rounded-2xl md:rounded-[2rem] flex items-center justify-center relative overflow-hidden group shadow-lg order-1 md:order-2 md:min-h-[250px]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,204,255,0.15)_0%,transparent_70%)]" />
              <Eye className="w-8 h-8 md:w-12 md:h-12 text-[#00CCFF] relative z-10 transition-transform duration-500 group-hover:scale-110" />
            </div>
          </div>

          {/* Mission */}
          <div className="grid grid-cols-5 md:grid-cols-3 gap-4 md:gap-6 items-stretch">
            <div className="col-span-1 md:col-span-1 bg-[#011116] rounded-2xl md:rounded-[2rem] flex items-center justify-center relative overflow-hidden group shadow-lg md:min-h-[250px]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,204,255,0.15)_0%,transparent_70%)]" />
              <Target className="w-8 h-8 md:w-12 md:h-12 text-[#00CCFF] relative z-10 transition-transform duration-500 group-hover:scale-110" />
            </div>
            <div className="col-span-4 md:col-span-2 bg-white rounded-2xl md:rounded-[2rem] p-6 md:p-12 shadow-sm flex flex-col justify-center relative overflow-hidden">
              <div className="absolute -right-10 -bottom-10 opacity-5 pointer-events-none">
                <svg width="200" height="200" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2 md:mb-4">Mission</h3>
              <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                To help organizations build and maintain a strong brand presence by delivering exceptional, data-driven communication strategies that resonate with their target audience and drive measurable growth.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
