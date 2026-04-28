"use client";
import Image from "next/image";
import { useState, useEffect } from "react";
import { X, PlayCircle } from "lucide-react";

interface Project {
  title: string;
  description: string;
  tag: string;
  src: string;
  images: string[];
  videos?: string[]; // Google Drive file IDs
}

interface ProjectCardProps {
  project: Project;
  colSpan?: string;
  sizes?: string;
  onClick: (project: Project) => void;
}

function ProjectCard({ project, colSpan = "md:col-span-3", sizes = "(max-width: 768px) 100vw, 50vw", onClick }: ProjectCardProps) {
  return (
    <div
      className={`${colSpan} relative rounded-3xl overflow-hidden group shadow-md cursor-pointer`}
      onClick={() => onClick(project)}
    >
      <Image
        src={project.src}
        alt={project.title}
        fill
        className="object-cover transition-transform duration-700 group-hover:scale-105"
        sizes={sizes}
      />

      {/* Hover Overlay */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-all duration-400 rounded-3xl" />

      {/* Top-right: Category Tag */}
      <div className="absolute top-5 right-5 z-10 opacity-0 group-hover:opacity-100 -translate-y-1.5 group-hover:translate-y-0 transition-all duration-400">
        <span className="bg-[#1a1a1a]/80 backdrop-blur-sm text-white text-xs font-medium px-4 py-2 rounded-full">
          {project.tag}
        </span>
      </div>

      {/* Play icon — always visible on video cards */}
      {project.videos && project.videos.length > 0 && (
        <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
          <div className="w-16 h-16 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
            <PlayCircle className="w-9 h-9 text-white" />
          </div>
        </div>
      )}

      {/* Bottom-left: Title + Description */}
      <div className="absolute bottom-0 left-0 right-0 z-10 p-7 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-400">
        <h4 className="text-white font-bold text-lg mb-1.5 leading-tight">{project.title}</h4>
        <p className="text-white/80 text-sm leading-snug max-w-[80%]">{project.description}</p>
      </div>
    </div>
  );
}

/* ── MODAL ── */
function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  // Close only on Escape — NOT on backdrop click
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  // Prevent body scroll while open
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  return (
    /* Backdrop — clicking does NOT close */
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#011116]/85 backdrop-blur-md py-10 px-4 md:px-10">
      {/* Modal container — scrollable */}
      <div className="relative w-full max-w-4xl mx-auto flex flex-col rounded-[2rem] bg-[#0d1b22] border border-white/10 shadow-2xl">

        {/* Sticky Header */}
        <div className="flex items-center justify-between px-8 py-5 border-b border-white/10 shrink-0">
          <h2 className="text-white text-xl font-semibold tracking-tight">{project.title}</h2>
          <button
            onClick={onClose}
            className="flex items-center gap-2 bg-[#00CCFF] hover:bg-[#00b0e0] text-black font-semibold text-sm px-5 py-2.5 rounded-full transition-colors"
          >
            <X className="w-4 h-4" />
            Close
          </button>
        </div>

        <div className="p-6 md:p-8 space-y-6">

          {/* Images */}
          {project.images.length > 0 && (
            <div className="bg-[#060f13] rounded-2xl p-4 md:p-6">
              <div className={`flex flex-wrap gap-4 ${project.images.length === 1 ? "justify-center" : "justify-start"}`}>
                {project.images.map((img, idx) => (
                  <div
                    key={idx}
                    className={`rounded-xl overflow-hidden ${project.images.length === 1 ? "w-full" : "flex-1 min-w-[200px]"}`}
                  >
                    <Image
                      src={img}
                      alt={`${project.title} — image ${idx + 1}`}
                      width={800}
                      height={800}
                      className="w-full h-auto object-contain rounded-xl"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Videos */}
          {project.videos && project.videos.length > 0 && (
            <div className="bg-[#060f13] rounded-2xl p-4 md:p-6 space-y-4">
              {project.videos.map((fileId, idx) => (
                <div key={idx} className="w-full rounded-xl overflow-hidden aspect-video">
                  <iframe
                    src={`https://drive.google.com/file/d/${fileId}/preview`}
                    className="w-full h-full rounded-xl"
                    allow="autoplay"
                    allowFullScreen
                  />
                </div>
              ))}
            </div>
          )}

        </div>

      </div>
    </div>
  );
}


/* ── GALLERY DATA ── */
const brandingProjects: Project[] = [
  {
    title: "GoMed",
    description: "Automate repetitive tasks to enhance accuracy and efficiency in accounting",
    tag: "Brand Identity Design",
    src: "/images/Gomed.png",
    images: ["/images/Gomed.png"],
  },
  {
    title: "Hungry Express",
    description: "Food and grocery delivery platform in Ibadan",
    tag: "Brand Identity Design",
    src: "/images/work1.png",
    images: ["/images/work1.png"],
  },
  {
    title: "Wonders Without End 2025",
    description: "Food and grocery delivery platform in Ibadan",
    tag: "Brand Identity Design",
    src: "/images/WWE.png",
    images: ["/images/WWE.png"],
  },
  {
    title: "StarGuide Academy",
    description: "Bridging the gap between theoretical knowledge and workplace application, serving professionals across Africa.",
    tag: "Brand Identity Design",
    src: "/images/starguide-1.png",
    images: ["/images/starguide-1.png", "/images/starguide-2.png"],
  },
  {
    title: "Bisi Mogaji",
    description: "Book launch flyers",
    tag: "Brand Identity Design",
    src: "/images/work2.png",
    images: ["/images/work2.png"],
  },
];

const digitalProjects: Project[] = [
  {
    title: "Eruwa Youth Awards (EYA)",
    description: "A yearly celebration dedicated to honoring the remarkable achievements of the youth in Eruwa.",
    tag: "Digital Campaign",
    src: "/images/EYA-2.png",
    images: ["/images/EYA-1.png", "/images/EYA-2.png", "/images/EYA-3.png", "/images/EYA-4.png", "/images/EYA-5.png"],
  },
  {
    title: "Eruwa Youth Awards (EYA)",
    description: "A yearly celebration dedicated to honoring the remarkable achievements of the youth in Eruwa.",
    tag: "Digital Campaign",
    src: "/images/EYA-3.png",
    images: ["/images/EYA-3.png", "/images/EYA-4.png", "/images/EYA-5.png"],
  },
  {
    title: "Eruwa Youth Awards (EYA)",
    description: "A yearly celebration dedicated to honoring the remarkable achievements of the youth in Eruwa.",
    tag: "Digital Campaign",
    src: "/images/EYA-1.png",
    images: ["/images/EYA-2.png", "/images/EYA-3.png", "/images/EYA-4.png", "/images/EYA-5.png"],
  },
];

const contentProjects: Project[] = [
  {
    title: "Olive Tree Tour",
    description: "A curated travel and tourism experience brand rooted in culture and discovery.",
    tag: "Content Production",
    src: "https://drive.google.com/thumbnail?id=1p6Rlg67dFld2-XYadr4VLCoLKyZRJ19O&sz=w1000",
    images: [],
    videos: ["1p6Rlg67dFld2-XYadr4VLCoLKyZRJ19O"],
  },
  {
    title: "StarGuide Academy",
    description: "Bridging the gap between theoretical knowledge and workplace application, serving professionals across Africa.",
    tag: "Content Production",
    src: "https://drive.google.com/thumbnail?id=1OrBgS0rX4_tLd5q8cmLjf56-BxzCGkOH&sz=w1000",
    images: [],
    videos: ["1p6Rlg67dFld2-XYadr4VLCoLKyZRJ19O", "1UBS9uQVExTATs3Vp-77HLc4PGdCX9Yz9"],
  },
  {
    title: "The Ascent Nation",
    description: "Empowering a generation of leaders through faith, community and strategic impact.",
    tag: "Content Production",
    src: "https://drive.google.com/thumbnail?id=1_UwCxC2daSCqKQgthOzVLujV7oI1EDjq&sz=w1000",
    images: [],
    videos: ["1_UwCxC2daSCqKQgthOzVLujV7oI1EDjq"],
  },
];

/* ── MAIN COMPONENT ── */
export default function PortfolioGallery() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  return (
    <>
      <section className="pb-24 bg-[#EFF8FF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">

          {/* BRANDING SECTION */}
          <div className="space-y-6">
            <div className="inline-block bg-white px-6 py-2.5 rounded-full shadow-sm">
              <span className="text-sm font-semibold text-gray-800">Branding</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-6 gap-6 auto-rows-[300px]">
              <div className="md:col-span-2 bg-[#011116] rounded-3xl p-8 flex items-center justify-center relative overflow-hidden group shadow-lg">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,204,255,0.1)_0%,transparent_60%)]" />
                <h3 className="text-2xl font-bold text-white relative z-10 transition-transform duration-500 group-hover:scale-110">Branding</h3>
              </div>
              <ProjectCard project={brandingProjects[0]} colSpan="md:col-span-4" sizes="(max-width: 768px) 100vw, 66vw" onClick={setActiveProject} />
              <ProjectCard project={brandingProjects[1]} onClick={setActiveProject} />
              <ProjectCard project={brandingProjects[2]} onClick={setActiveProject} />
              <ProjectCard project={brandingProjects[3]} onClick={setActiveProject} />
              <ProjectCard project={brandingProjects[4]} onClick={setActiveProject} />
            </div>
          </div>

          {/* DIGITAL CAMPAIGN SECTION */}
          <div className="space-y-6">
            <div className="inline-block bg-white px-6 py-2.5 rounded-full shadow-sm">
              <span className="text-sm font-semibold text-gray-800">Digital Campaign</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-6 gap-6 auto-rows-[300px]">
              <ProjectCard project={digitalProjects[0]} colSpan="md:col-span-4" sizes="(max-width: 768px) 100vw, 66vw" onClick={setActiveProject} />
              <div className="md:col-span-2 bg-[#011116] rounded-3xl p-8 flex items-center justify-center relative overflow-hidden group shadow-lg">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,204,255,0.1)_0%,transparent_60%)]" />
                <h3 className="text-2xl font-bold text-white relative z-10 transition-transform duration-500 group-hover:scale-110">Digital Campaign</h3>
              </div>
              <ProjectCard project={digitalProjects[1]} onClick={setActiveProject} />
              <ProjectCard project={digitalProjects[2]} onClick={setActiveProject} />
            </div>
          </div>

          {/* CONTENT PRODUCTION SECTION */}
          <div className="space-y-6">
            <div className="inline-block bg-white px-6 py-2.5 rounded-full shadow-sm">
              <span className="text-sm font-semibold text-gray-800">Content Production</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-6 gap-6 auto-rows-[300px]">
              <ProjectCard project={contentProjects[0]} colSpan="md:col-span-4" sizes="(max-width: 768px) 100vw, 66vw" onClick={setActiveProject} />
              <div className="md:col-span-2 bg-[#011116] rounded-3xl p-8 flex items-center justify-center relative overflow-hidden group shadow-lg">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,204,255,0.1)_0%,transparent_60%)]" />
                <h3 className="text-2xl font-bold text-white relative z-10 transition-transform duration-500 group-hover:scale-110">Content Production</h3>
              </div>
              <ProjectCard project={contentProjects[1]} onClick={setActiveProject} />
              <ProjectCard project={contentProjects[2]} onClick={setActiveProject} />
            </div>
          </div>

        </div>
      </section>

      {/* Modal */}
      {activeProject && (
        <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
      )}
    </>
  );
}
