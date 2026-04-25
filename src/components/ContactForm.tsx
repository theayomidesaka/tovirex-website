"use client";
import { useState } from "react";

export default function ContactForm() {
  const [selectedService, setSelectedService] = useState<string>("Marketing Strategy");

  const services = [
    "Branding",
    "Marketing Strategy",
    "Digital Media & Content",
    "Public Relation"
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-[#F0F8FF] to-[#E5F2FE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row gap-16 items-start">
        
        {/* Left Side: Services Selection */}
        <div className="w-full lg:w-5/12 flex flex-col gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-4">
            {services.map((service) => (
              <button
                key={service}
                onClick={() => setSelectedService(service)}
                className={`py-5 px-6 rounded-2xl text-left font-semibold transition-all duration-300 ${
                  selectedService === service 
                  ? "bg-[#011116] text-white shadow-lg scale-[1.02]" 
                  : "bg-white text-gray-800 hover:bg-gray-100 border border-gray-200"
                }`}
              >
                {service}
              </button>
            ))}
          </div>
        </div>

        {/* Right Side: Form Card */}
        <div className="w-full lg:w-7/12 relative group">
          {/* Subtle cyan glows behind the form */}
          <div className="absolute -top-10 -right-10 w-64 h-64 bg-[#00CCFF]/20 blur-[80px] rounded-full pointer-events-none transition-opacity duration-500 opacity-50 group-hover:opacity-100" />
          <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-[#00CCFF]/20 blur-[80px] rounded-full pointer-events-none transition-opacity duration-500 opacity-50 group-hover:opacity-100" />
          
          <div className="bg-white/80 backdrop-blur-xl border border-white/50 rounded-[2.5rem] p-10 md:p-14 shadow-xl relative z-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Start Your Project</h2>
            <p className="text-gray-500 mb-10 text-sm">Tell us about your project.</p>

            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="firstName" className="text-sm font-medium text-gray-700">First Name</label>
                  <input type="text" id="firstName" placeholder="Chuckwu" className="w-full px-5 py-4 bg-[#F8FAFC] border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#00CCFF]/50 transition-all text-sm" />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="lastName" className="text-sm font-medium text-gray-700">Last Name</label>
                  <input type="text" id="lastName" placeholder="Bello" className="w-full px-5 py-4 bg-[#F8FAFC] border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#00CCFF]/50 transition-all text-sm" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-sm font-medium text-gray-700">Email Address</label>
                  <input type="email" id="email" placeholder="cbello@testmail.com" className="w-full px-5 py-4 bg-[#F8FAFC] border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#00CCFF]/50 transition-all text-sm" />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="phone" className="text-sm font-medium text-gray-700">Phone Number</label>
                  <input type="tel" id="phone" placeholder="0810 350 0474" className="w-full px-5 py-4 bg-[#F8FAFC] border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#00CCFF]/50 transition-all text-sm" />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="projectTitle" className="text-sm font-medium text-gray-700">Project Title</label>
                <input type="text" id="projectTitle" placeholder="Project name" className="w-full px-5 py-4 bg-[#F8FAFC] border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#00CCFF]/50 transition-all text-sm" />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="projectDescription" className="text-sm font-medium text-gray-700">Project Description</label>
                <textarea id="projectDescription" rows={4} placeholder="Briefly describe what you're looking for..." className="w-full px-5 py-4 bg-[#F8FAFC] border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#00CCFF]/50 transition-all text-sm resize-none"></textarea>
              </div>

              <button type="submit" className="mt-8 bg-[#011116] hover:bg-black text-white font-semibold py-4 px-10 rounded-full transition-colors inline-block w-full sm:w-auto text-sm">
                Submit
              </button>
            </form>
          </div>
        </div>

      </div>
    </section>
  );
}
