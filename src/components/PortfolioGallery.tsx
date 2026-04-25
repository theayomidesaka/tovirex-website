import Image from "next/image";

export default function PortfolioGallery() {
  return (
    <section className="pb-24 bg-[#EFF8FF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        
        {/* BRANDING SECTION */}
        <div className="space-y-6">
          {/* Label Badge */}
          <div className="inline-block bg-white px-6 py-2.5 rounded-full shadow-sm">
            <span className="text-sm font-semibold text-gray-800">Branding</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-6 gap-6 auto-rows-[300px]">
            {/* Row 1: 1/3 and 2/3 */}
            <div className="md:col-span-2 bg-[#011116] rounded-3xl p-8 flex items-center justify-center relative overflow-hidden group shadow-lg">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,204,255,0.1)_0%,transparent_60%)]" />
              <h3 className="text-2xl font-bold text-white relative z-10 transition-transform duration-500 group-hover:scale-110">Branding</h3>
            </div>
            <div className="md:col-span-4 relative rounded-3xl overflow-hidden group shadow-md">
              <Image src="/images/work1.png" alt="Branding Project 1" fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(max-width: 768px) 100vw, 66vw" />
            </div>

            {/* Row 2: 1/2 and 1/2 */}
            <div className="md:col-span-3 relative rounded-3xl overflow-hidden group shadow-md">
              <Image src="/images/work2.png" alt="Branding Project 2" fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(max-width: 768px) 100vw, 50vw" />
            </div>
            <div className="md:col-span-3 relative rounded-3xl overflow-hidden group shadow-md">
              <Image src="/images/work3.png" alt="Branding Project 3" fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(max-width: 768px) 100vw, 50vw" />
            </div>

            {/* Row 3: 1/2 and 1/2 */}
            <div className="md:col-span-3 relative rounded-3xl overflow-hidden group shadow-md">
              <Image src="/images/work4.png" alt="Branding Project 4" fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(max-width: 768px) 100vw, 50vw" />
            </div>
            <div className="md:col-span-3 relative rounded-3xl overflow-hidden group shadow-md">
              <Image src="/images/work5.png" alt="Branding Project 5" fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(max-width: 768px) 100vw, 50vw" />
            </div>
          </div>
        </div>

        {/* DIGITAL CAMPAIGN SECTION */}
        <div className="space-y-6">
          <div className="inline-block bg-white px-6 py-2.5 rounded-full shadow-sm">
            <span className="text-sm font-semibold text-gray-800">Digital Campaign</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-6 gap-6 auto-rows-[300px]">
            {/* Row 1: 2/3 and 1/3 */}
            <div className="md:col-span-4 relative rounded-3xl overflow-hidden group shadow-md">
              <Image src="/images/work2.png" alt="Digital Campaign Project 1" fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(max-width: 768px) 100vw, 66vw" />
            </div>
            <div className="md:col-span-2 bg-[#011116] rounded-3xl p-8 flex items-center justify-center relative overflow-hidden group shadow-lg">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,204,255,0.1)_0%,transparent_60%)]" />
              <h3 className="text-2xl font-bold text-white relative z-10 transition-transform duration-500 group-hover:scale-110">Digital Campaign</h3>
            </div>

            {/* Row 2: 1/2 and 1/2 */}
            <div className="md:col-span-3 relative rounded-3xl overflow-hidden group shadow-md">
              <Image src="/images/work5.png" alt="Digital Campaign Project 2" fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(max-width: 768px) 100vw, 50vw" />
            </div>
            <div className="md:col-span-3 relative rounded-3xl overflow-hidden group shadow-md">
              <Image src="/images/work3.png" alt="Digital Campaign Project 3" fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(max-width: 768px) 100vw, 50vw" />
            </div>
          </div>
        </div>

        {/* CONTENT PRODUCTION SECTION */}
        <div className="space-y-6">
          <div className="inline-block bg-white px-6 py-2.5 rounded-full shadow-sm">
            <span className="text-sm font-semibold text-gray-800">Content Production</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-6 gap-6 auto-rows-[300px]">
            {/* Row 1: 2/3 and 1/3 */}
            <div className="md:col-span-4 relative rounded-3xl overflow-hidden group shadow-md">
              <Image src="/images/work4.png" alt="Content Production Project 1" fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(max-width: 768px) 100vw, 66vw" />
            </div>
            <div className="md:col-span-2 bg-[#011116] rounded-3xl p-8 flex items-center justify-center relative overflow-hidden group shadow-lg">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,204,255,0.1)_0%,transparent_60%)]" />
              <h3 className="text-2xl font-bold text-white relative z-10 transition-transform duration-500 group-hover:scale-110">Content Production</h3>
            </div>

            {/* Row 2: 1/2 and 1/2 */}
            <div className="md:col-span-3 relative rounded-3xl overflow-hidden group shadow-md">
              <Image src="/images/work1.png" alt="Content Production Project 2" fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(max-width: 768px) 100vw, 50vw" />
            </div>
            <div className="md:col-span-3 relative rounded-3xl overflow-hidden group shadow-md">
              <Image src="/images/work2.png" alt="Content Production Project 3" fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(max-width: 768px) 100vw, 50vw" />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
