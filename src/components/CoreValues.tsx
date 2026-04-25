import { Award, Eye, PencilRuler, LineChart, Zap } from "lucide-react";

export default function CoreValues() {
  const values = [
    {
      id: "excellence",
      title: "Excellence",
      description: "We go above and beyond to deliver top-tier results in everything we do.",
      icon: <Award className="w-6 h-6 text-[#00CCFF]" />
    },
    {
      id: "clarity",
      title: "Clarity",
      description: "We communicate simply and effectively, leaving no room for confusion.",
      icon: <Eye className="w-6 h-6 text-[#00CCFF]" />
    },
    {
      id: "creativity",
      title: "Creativity",
      description: "We embrace innovative thinking to solve problems and tell compelling stories.",
      icon: <PencilRuler className="w-6 h-6 text-[#00CCFF]" />
    },
    {
      id: "strategic",
      title: "Strategic Insights",
      description: "Our decisions are driven by data, research, and a deep understanding of your market.",
      icon: <LineChart className="w-6 h-6 text-[#00CCFF]" />
    },
    {
      id: "impact",
      title: "Impact",
      description: "We focus on outcomes that matter, creating lasting value for our clients.",
      icon: <Zap className="w-6 h-6 text-[#00CCFF]" />
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-[#bcebff] to-[#00CCFF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Header Card */}
          <div className="bg-white rounded-[2rem] p-10 flex flex-col items-center justify-center shadow-md min-h-[260px]">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
              Core Values
            </h2>
          </div>

          {/* Value Cards */}
          {values.map((value) => (
            <div key={value.id} className="bg-white rounded-[2rem] p-10 flex flex-col items-center text-center shadow-md min-h-[260px] transition-transform hover:-translate-y-1">
              <div className="w-14 h-14 bg-[#EFF8FF] rounded-full flex items-center justify-center mb-6 shadow-[inset_0_-3px_8px_rgba(0,204,255,0.2)]">
                {value.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed max-w-[280px]">
                {value.description}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
