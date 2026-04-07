import React from "react";
import { ArrowUpRight, FileText } from "lucide-react";
import { motion, Variants } from "framer-motion"; // Import Variants type

// --- PDF IMPORTS ---
import softPdf from "@/images/Soft.pdf";
import travelPdf from "@/images/Travell.pdf";
import JapanesePdf from "@/images/JAPANESE.pdf";
import StorePdf from "@/images/Store.pdf";
import googlepdf from "@/images/Google.pdf";
import linkedIn from "@/images/linkedIn.pdf";

const Projects = () => {
  const pdfProjects = [
    {
      id: "01",
      title: "Google Ads & Campaigns",
      subtitle: "Performance Scaling",
      category: "Digital Marketing",
      accent: "bg-[#F2EFE9]",
      file: googlepdf
    },
    {
      id: "02",
      title: "LinkedIn Business Solutions",
      subtitle: "Strategic Partnerships",
      category: "Public Relations",
      accent: "bg-[#EAE7E2]",
      file: linkedIn
    },
    {
      id: "03",
      title: "Travel Agency Strategy",
      subtitle: "Global Tourism Branding",
      category: "Marketing Strategy",
      accent: "bg-[#E5E1DA]",
      file: travelPdf
    },
    {
      id: "04",
      title: "Modern Personal Branding",
      subtitle: "Visual Identity Rules",
      category: "Social Media",
      accent: "bg-[#F2EFE9]",
      file: softPdf
    },
    {
      id: "05",
      title: "Store Optimization Analysis",
      subtitle: "Data into Insights",
      category: "Data Analysis",
      accent: "bg-[#EAE7E2]",
      file: StorePdf
    },
    {
      id: "06",
      title: "Japanese Restaurant",
      subtitle: "The Art of Culinary Branding",
      category: "Food & Beverage",
      accent: "bg-[#D4CEC3]",
      file: JapanesePdf
    }
  ];

  const handleOpenPdf = (fileUrl: string) => {
    window.open(fileUrl, "_blank", "noopener,noreferrer");
  };

  // FIX: Explicitly type the variants and use a cubic-bezier or cast the easing string
  const fadeInUp: Variants = {
    hidden: { y: 30, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1, 
      transition: { 
        duration: 0.8, 
        ease: [0.22, 1, 0.36, 1] // Custom cubic-bezier is smoother and avoids string type errors
      } 
    },
  };

  return (
    <section id="projects" className="bg-[#F9F8F6] dark:bg-[#121212] py-24 md:py-40 transition-colors duration-700 font-serif">
      <div className="container mx-auto px-8 max-w-7xl">
        
        {/* --- SECTION HEADER --- */}
        <header className="mb-20 md:mb-32">
          <div className="flex items-center gap-4 mb-6">
            <span className="h-[1px] w-8 bg-[#8E7F72]" />
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-[#1A1A1A] dark:text-[#EFEFEF] font-sans text-[10px] uppercase tracking-[0.5em] block"
            >
              Digital Archives
            </motion.span>
          </div>
          <motion.h2 
            initial="hidden"
            whileInView="visible"
            variants={fadeInUp}
            className="text-6xl md:text-8xl tracking-tighter text-[#1A1A1A] dark:text-[#EFEFEF] leading-[0.85]"
          >
            Selected <span className="italic font-light text-[#8E7F72]">Projects.</span>
          </motion.h2>
        </header>

        {/* --- PROJECT GRID --- */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-4 md:gap-x-12 gap-y-12 md:gap-y-24">
          {pdfProjects.map((project, i) => (
            <motion.div
              key={i}
              initial="hidden"
              whileInView="visible"
              variants={fadeInUp}
              viewport={{ once: true }}
              onClick={() => handleOpenPdf(project.file)}
              className="group cursor-pointer flex flex-col"
            >
              <div className={`relative aspect-[2/3] md:aspect-[3/4] ${project.accent} overflow-hidden transition-all duration-700 flex flex-col justify-between p-6 md:p-12 border border-black/[0.03] shadow-[0_15px_40px_rgba(0,0,0,0.03)] group-hover:shadow-[0_30px_60px_rgba(0,0,0,0.08)] group-hover:-translate-y-2`}>
                
                <div className="absolute inset-0 opacity-[0.05] pointer-events-none mix-blend-multiply bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')]" />
                
                <div className="relative z-10 flex justify-between items-start">
                  <span className="text-[10px] font-sans font-black tracking-widest text-[#8E7F72]/50">{project.id}</span>
                  <FileText size={16} strokeWidth={1} className="text-[#8E7F72]" />
                </div>

                <div className="relative z-10">
                  <h3 className="text-xl md:text-4xl font-serif italic text-[#1A1A1A] leading-[1.2] mb-2">
                    {project.title}
                  </h3>
                  <p className="text-[8px] md:text-[10px] font-sans font-bold tracking-[0.2em] uppercase text-[#8E7F72]">
                    {project.subtitle}
                  </p>
                </div>

                <div className="relative z-10 flex items-center justify-between">
                   <div className="hidden md:flex w-10 h-10 rounded-full border border-black/10 items-center justify-center text-[#1A1A1A] group-hover:bg-[#1A1A1A] group-hover:text-white transition-all duration-500">
                      <ArrowUpRight size={16} />
                   </div>
                   <div className="md:hidden text-[8px] font-sans font-bold uppercase tracking-widest text-[#1A1A1A] border-b border-[#8E7F72] pb-1">
                      View PDF
                   </div>
                </div>
              </div>
              
              <div className="mt-6 px-1 hidden md:flex justify-between items-end">
                <div className="space-y-1">
                  <span className="text-[9px] font-sans font-bold text-[#8E7F72] uppercase tracking-[0.3em]">{project.category}</span>
                  <h4 className="text-lg font-serif italic text-[#1A1A1A] dark:text-[#EFEFEF]">Open Dossier</h4>
                </div>
                <ArrowUpRight size={18} className="text-[#8E7F72] opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* --- SECTION FOOTER --- */}
        <footer className="mt-32 md:mt-48 text-center border-t border-black/[0.05] dark:border-white/[0.05] pt-20">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="space-y-8"
          >
            <p className="text-xl md:text-4xl font-serif italic text-[#1A1A1A] dark:text-[#EFEFEF] leading-tight max-w-3xl mx-auto">
              "Strategic documentation is the bridge between <span className="text-[#8E7F72]">vision</span> and <span className="text-[#8E7F72]">execution</span>."
            </p>
            <div className="inline-flex flex-col items-center">
              <div className="h-10 w-[1px] bg-[#8E7F72] mb-4" />
              <p className="text-[10px] md:text-[12px] font-sans font-black uppercase tracking-[0.5em] text-[#1A1A1A] dark:text-white">
                Elisa Abou Chakra
              </p>
              <p className="text-[9px] font-sans text-gray-400 uppercase tracking-widest mt-2 font-bold">Digital Marketing Archive</p>
            </div>
          </motion.div>
        </footer>

      </div>
    </section>
  );
};

export default Projects;