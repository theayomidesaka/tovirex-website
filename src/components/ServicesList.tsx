import Image from "next/image";
import { Target, Sparkles, Laptop, Users, Camera, Radio } from "lucide-react";

export default function ServicesList() {
  const services = [
    {
      id: "marketing",
      label: "01 STRATEGY",
      title: "Marketing Strategy",
      description: "We develop structured marketing strategies that help organizations position their brand clearly, reach the right audience, and achieve their business objectives.",
      icon: <Target className="w-5 h-5 text-[#00CCFF]" />,
      image: "/images/marketing.png"
    },
    {
      id: "branding",
      label: "02 IDENTITY",
      title: "Branding",
      description: "We help organizations build strong and consistent brand identities that reflect their values and strengthen recognition across all touchpoints.",
      icon: <Sparkles className="w-5 h-5 text-[#00CCFF]" />,
      image: "/images/branding.png"
    },
    {
      id: "digital",
      label: "03 DIGITAL",
      title: "Digital Media & Content",
      description: "We create and manage digital content that engages audiences, strengthens visibility, and supports communication goals across digital platforms.",
      icon: <Laptop className="w-5 h-5 text-[#00CCFF]" />,
      image: "/images/digital_media.png"
    },
    {
      id: "pr",
      label: "04 PR",
      title: "Public Relations & Communications",
      description: "We support organizations in managing perception, engaging stakeholders, and strengthening their public presence through effective communication.",
      icon: <Users className="w-5 h-5 text-[#00CCFF]" />,
      image: "/images/pr.png"
    },
    {
      id: "content",
      label: "05 CONTENT",
      title: "Content Creation",
      description: "We produce high-quality photography, video, and multimedia content designed to communicate ideas clearly and professionally.",
      icon: <Camera className="w-5 h-5 text-[#00CCFF]" />,
      image: "/images/work1.png"
    },
    {
      id: "integrated",
      label: "06 INTEGRATED",
      title: "Integrated Communications",
      description: "We bring strategy, content, and platforms together to deliver coordinated communication efforts that produce measurable impact.",
      icon: <Radio className="w-5 h-5 text-[#00CCFF]" />,
      image: "/images/integrated.png"
    }
  ];

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div key={service.id} id={service.id} className="bg-white rounded-[2rem] p-8 shadow-sm hover:shadow-md transition-shadow flex flex-col h-full group">
              
              <div className="flex justify-between items-start mb-8">
                <div className="w-12 h-12 bg-[#EFF8FF] rounded-xl flex items-center justify-center transition-colors group-hover:bg-[#00CCFF] group-hover:text-white">
                  <div className="text-[#00CCFF] group-hover:text-white transition-colors">
                    {service.icon}
                  </div>
                </div>
                <span className="text-[10px] font-bold tracking-widest text-gray-400 uppercase mt-2">
                  {service.label}
                </span>
              </div>

              <div className="flex-grow">
                <h3 className="text-xl font-bold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-8">
                  {service.description}
                </p>
              </div>

              <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden mt-auto">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
