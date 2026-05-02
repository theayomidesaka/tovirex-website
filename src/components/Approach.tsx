import { Ear, Lightbulb, Target, Zap, RefreshCw } from "lucide-react";

export default function Approach() {
  const steps = [
    {
      id: "listen",
      name: "Listen",
      icon: <Ear className="w-[2.5rem] h-[2.5rem]" />,
      color: "bg-cyan-500",
      borderColor: "border-cyan-500/30",
      glowColor: "shadow-cyan-500/20",
    },
    {
      id: "understand",
      name: "Understand",
      icon: <Lightbulb className="w-[2.5rem] h-[2.5rem]" />,
      color: "bg-orange-500",
      borderColor: "border-orange-500/30",
      glowColor: "shadow-orange-500/20",
    },
    {
      id: "strategize",
      name: "Strategize",
      icon: <Target className="w-[2.5rem] h-[2.5rem]" />,
      color: "bg-green-500",
      borderColor: "border-green-500/30",
      glowColor: "shadow-green-500/20",
    },
    {
      id: "execute",
      name: "Execute",
      icon: <Zap className="w-[2.5rem] h-[2.5rem]" />,
      color: "bg-yellow-500",
      borderColor: "border-yellow-500/30",
      glowColor: "shadow-yellow-500/20",
    },
    {
      id: "refine",
      name: "Refine",
      icon: <RefreshCw className="w-[2.5rem] h-[2.5rem]" />,
      color: "bg-pink-500",
      borderColor: "border-pink-500/30",
      glowColor: "shadow-pink-500/20",
    },
  ];

  return (
    <section className="py-24 bg-[#011116] text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,210,255,0.05)_0%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <span className="inline-block bg-[#161D1F] text-white text-xs font-medium capitalize tracking-widest py-[0.9375rem] pr-[5.625rem] pl-[1.25rem] rounded-full mb-6 shadow-[inset_0_-5.78px_11.6px_#43D8FF]">
          How We Work
        </span>

        <h2 className="max-w-4xl mx-auto text-3xl md:text-5xl font-semibold leading-tight md:leading-[3.7rem] mb-6">
          Effective communication begins with understanding.
        </h2>

        <p className="text-gray-400 max-w-2xl mx-auto mb-16">
          We take the time to understand your goals, audience, and challenges
          to craft strategies that resonate and deliver impact.
        </p>

        <div className="flex flex-col items-center gap-4">
          <div className="flex flex-col lg:flex-row lg:flex-nowrap items-center justify-center gap-4 w-full">
            <div className="hidden lg:flex items-center text-[#ffffff] lg:mr-4 font-semibold text-2xl lg:text-[2.25rem] tracking-tight">
              How We Work
            </div>

            {steps.slice(0, 2).map((step) => (
              <div
                key={step.id}
                className={`flex items-center gap-3 bg-white/5 border ${step.borderColor} p-4 lg:pl-[0.625rem] lg:py-[0.625rem] lg:pr-[6.25rem] rounded-[1.25rem] shadow-lg ${step.glowColor} transition-transform hover:-translate-y-1 w-full lg:w-auto`}
              >
                <div className={`${step.color} flex items-center justify-center w-12 h-12 lg:w-[5rem] lg:h-[5rem] rounded-[1rem] text-white shrink-0`}>
                  {step.icon}
                </div>
                <span className="font-medium text-xl lg:text-[2.25rem] whitespace-nowrap">{step.name}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-col lg:flex-row lg:flex-nowrap items-center justify-center gap-4 w-full">
            {steps.slice(2).map((step) => (
              <div
                key={step.id}
                className={`flex items-center gap-3 bg-white/5 border ${step.borderColor} p-4 lg:pl-[0.625rem] lg:py-[0.625rem] lg:pr-[6.25rem] rounded-[1.25rem] shadow-lg ${step.glowColor} transition-transform hover:-translate-y-1 w-full lg:w-auto`}
              >
                <div className={`${step.color} flex items-center justify-center w-12 h-12 lg:w-[5rem] lg:h-[5rem] rounded-[1rem] text-white shrink-0`}>
                  {step.icon}
                </div>
                <span className="font-medium text-xl lg:text-[2.25rem] whitespace-nowrap">{step.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
