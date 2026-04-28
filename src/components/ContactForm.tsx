"use client";
import { useState, useActionState } from "react";
import { Phone } from "lucide-react";
import { submitInquiry } from "@/app/actions/submitInquiry";

export default function ContactForm() {
  const [selectedService, setSelectedService] = useState<string>("Branding");
  const [state, formAction, isPending] = useActionState(submitInquiry, null as any);

  const services = [
    "Branding",
    "Marketing/Advertisement",
    "Photography/Videography",
    "Social Media Management and Strategy"
  ];

  return (
    <section className="pt-32 pb-24 bg-gradient-to-br from-[#F0F8FF] to-[#E5F2FE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row gap-16 items-start">

        {/* Left Side: Services Selection */}
        <div className="w-full lg:w-5/12 flex flex-col gap-6 lg:sticky lg:top-[6rem]">

          {/* Quick Contact Actions */}
          <div className="bg-white border border-gray-200 rounded-2xl p-5 flex flex-col gap-4">
            <p className="text-sm font-medium text-gray-500">Prefer to reach us directly?</p>
            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3">
              <a
                href="https://wa.me/2349161032000"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-semibold text-sm px-6 py-3.5 rounded-full transition-all duration-300 hover:shadow-[0_4px_20px_rgba(37,211,102,0.35)] hover:-translate-y-0.5 flex-1"
                aria-label="Chat on WhatsApp"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Chat on WhatsApp
              </a>

              <a
                href="tel:+2349161032000"
                className="flex items-center justify-center gap-3 bg-[#011116] hover:bg-black text-white font-semibold text-sm px-6 py-3.5 rounded-full transition-all duration-300 hover:shadow-[0_4px_20px_rgba(1,17,22,0.3)] hover:-translate-y-0.5 flex-1"
                aria-label="Call us"
              >
                <Phone className="w-4 h-4 shrink-0" />
                Call Us
              </a>
            </div>
          </div>

          {/* Service Selector */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-4">
            {services.map((service) => (
              <button
                type="button"
                key={service}
                onClick={() => setSelectedService(service)}
                className={`py-5 px-6 rounded-2xl text-left font-semibold transition-all duration-300 ${selectedService === service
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

          <div className="bg-white/80 backdrop-blur-xl border border-white/50 rounded-[1.5rem] p-10 md:p-14 shadow-xl relative z-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Start Your Project</h2>
            <p className="text-gray-500 mb-10 text-sm">Tell us about your project.</p>

            {state?.message && (
              <div className={`mb-6 p-4 rounded-xl text-sm ${state.success ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'}`}>
                {state.message}
              </div>
            )}

            <form action={formAction} className="space-y-6">
              <input type="hidden" name="selectedService" value={selectedService} />
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="firstName" className="text-sm font-medium text-gray-700">First Name</label>
                  <input type="text" id="firstName" name="firstName" placeholder="Chuckwu" className="w-full px-5 py-4 bg-[#F8FAFC] border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#00CCFF]/50 transition-all text-sm" />
                  {state?.errors?.firstName && <span className="text-red-500 text-xs">{state.errors.firstName[0]}</span>}
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="lastName" className="text-sm font-medium text-gray-700">Last Name</label>
                  <input type="text" id="lastName" name="lastName" placeholder="Bello" className="w-full px-5 py-4 bg-[#F8FAFC] border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#00CCFF]/50 transition-all text-sm" />
                  {state?.errors?.lastName && <span className="text-red-500 text-xs">{state.errors.lastName[0]}</span>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-sm font-medium text-gray-700">Email Address</label>
                  <input type="email" id="email" name="email" placeholder="cbello@testmail.com" className="w-full px-5 py-4 bg-[#F8FAFC] border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#00CCFF]/50 transition-all text-sm" />
                  {state?.errors?.email && <span className="text-red-500 text-xs">{state.errors.email[0]}</span>}
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="phone" className="text-sm font-medium text-gray-700">Phone Number</label>
                  <input type="tel" id="phone" name="phone" placeholder="0810 350 0474" className="w-full px-5 py-4 bg-[#F8FAFC] border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#00CCFF]/50 transition-all text-sm" />
                  {state?.errors?.phone && <span className="text-red-500 text-xs">{state.errors.phone[0]}</span>}
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="projectTitle" className="text-sm font-medium text-gray-700">Project Title</label>
                <input type="text" id="projectTitle" name="projectTitle" placeholder="Project name" className="w-full px-5 py-4 bg-[#F8FAFC] border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#00CCFF]/50 transition-all text-sm" />
                {state?.errors?.projectTitle && <span className="text-red-500 text-xs">{state.errors.projectTitle[0]}</span>}
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="projectDescription" className="text-sm font-medium text-gray-700">Project Description</label>
                <textarea id="projectDescription" name="projectDescription" rows={4} placeholder="Briefly describe what you're looking for..." className="w-full px-5 py-4 bg-[#F8FAFC] border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#00CCFF]/50 transition-all text-sm resize-none"></textarea>
                {state?.errors?.projectDescription && <span className="text-red-500 text-xs">{state.errors.projectDescription[0]}</span>}
              </div>

              <button type="submit" disabled={isPending} className="mt-8 bg-[#011116] hover:bg-black text-white font-semibold py-4 px-10 rounded-full transition-colors inline-block w-full sm:w-auto text-sm disabled:opacity-70 disabled:cursor-not-allowed">
                {isPending ? "Submitting..." : "Submit"}
              </button>
            </form>
          </div>
        </div>

      </div>
    </section>
  );
}
