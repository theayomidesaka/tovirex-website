export default function ServicesHero() {
  return (
    <section className="relative -mt-[110px] pt-[calc(6rem+110px)] pb-12 md:pb-24 bg-[#EFF8FF] overflow-hidden">
      {/* Decorative Wave/Gradient Background */}
      <div className="absolute top-[-20%] right-[-10%] w-[60vw] max-w-[800px] h-[800px] bg-gradient-to-bl from-[#00CCFF]/20 to-transparent rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute bottom-[-20%] left-[-10%] w-[50vw] max-w-[600px] h-[600px] bg-gradient-to-tr from-[#00CCFF]/10 to-transparent rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <h1 className="text-4xl md:text-5xl lg:text-[4rem] font-semibold text-gray-900 mb-6 tracking-tight">
          Our Services
        </h1>
        <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
          Integrated solutions designed to strengthen brands and improve communication effectiveness in an increasingly digital landscape.
        </p>
      </div>
    </section>
  );
}
