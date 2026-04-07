import React from "react";
import { motion } from "framer-motion";
import { Briefcase, Languages, Heart, ShoppingCart, ArrowRight } from "lucide-react";

const experiences = [
  {
    year: "2025",
    company: "Youth German School",
    role: "German Language Instructor",
    period: "Aug 2025 – Present",
    description: "K-10 Instruction | 13 Classes | A1 to C2 Levels",
    icon: Languages,
  },
  {
    year: "2024",
    company: "Saka Trading",
    role: "Marketing Assistant",
    period: "May 2024 – June 2025",
    description: "Digital Campaigns | SEO/SEM | Social Strategy",
    icon: Briefcase,
    isHighlight: true,
  },
  {
    year: "2023",
    company: "WTG Academy",
    role: "German Instructor (A1)",
    period: "Oct – Dec 2025",
    description: "Adult Education | Modern Digital Tools",
    icon: Languages,
  },
  {
    year: "2022",
    company: "Joumana Beauty",
    role: "Admin & Customer Care",
    period: "July 2022 – July 2023",
    description: "Social Media Engagement | Client Relations",
    icon: Briefcase,
  },
  {
    year: "2021",
    company: "Pflege von Herzen",
    role: "Care Assistant",
    period: "May 2021 – July 2023",
    description: "Patient Care | Medical Documentation",
    icon: Heart,
  },
  {
    year: "2020",
    company: "HOL'AB",
    role: "Retail Assistant",
    period: "July 2020 – Aug 2021",
    description: "Inventory Management | Sales Ops",
    icon: ShoppingCart,
  },
];

const infiniteExperiences = [...experiences, ...experiences];

const Experience = () => {
  return (
    <section 
      id="experience" 
      className="py-32 bg-[#F9F8F6] dark:bg-[#121212] overflow-hidden transition-colors duration-700 font-serif"
    >
      {/* SECTION HEADER */}
      <div className="container mx-auto px-8 mb-20">
        <div className="flex items-center gap-4 mb-6">
          <span className="h-[1px] w-12 bg-[#8E7F72]" />
          <span className="font-sans text-[11px] tracking-[0.4em] font-bold text-[#1A1A1A] dark:text-[#EFEFEF] uppercase">
            Professional Journey
          </span>
        </div>
        <h2 className="text-6xl md:text-8xl tracking-tighter text-[#1A1A1A] dark:text-[#EFEFEF] leading-[0.85]">
          The Experience <span className="italic font-light text-[#8E7F72]">Loop.</span>
        </h2>
        <div className="flex items-center gap-3 mt-8">
            <p className="font-sans text-[9px] uppercase tracking-[0.3em] text-gray-400 font-bold">
                Hover to pause and explore
            </p>
            <motion.div 
                animate={{ x: [0, 5, 0] }} 
                transition={{ repeat: Infinity, duration: 2 }}
            >
                <ArrowRight size={12} className="text-[#8E7F72]" />
            </motion.div>
        </div>
      </div>

      {/* INFINITE SCROLL TRACK */}
      <div className="relative flex overflow-hidden group">
        <motion.div 
          className="flex gap-8 whitespace-nowrap"
          animate={{ x: [0, "-50%"] }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 50, // Slightly slower for better readability
              ease: "linear",
            },
          }}
          style={{ display: "flex", width: "fit-content" }}
          whileHover={{ animationPlayState: "paused" }}
        >
          {infiniteExperiences.map((exp, index) => (
            <div
              key={index}
              className="relative w-[380px] md:w-[480px] flex-shrink-0 py-10"
            >
              {/* LARGE GHOST YEAR */}
              <div className="absolute top-0 left-4 text-[12rem] font-bold text-[#1A1A1A]/[0.02] dark:text-white/[0.02] pointer-events-none select-none z-0 tracking-tighter">
                {exp.year}
              </div>

              {/* CARD CONTENT */}
              <div className={`relative z-10 p-10 transition-all duration-700 border h-full flex flex-col justify-between ${
                exp.isHighlight 
                ? "bg-[#1A1A1A] dark:bg-[#1E1E1E] text-white border-transparent shadow-[0_40px_80px_-20px_rgba(0,0,0,0.25)]" 
                : "bg-white dark:bg-[#1E1E1E] border-black/[0.05] dark:border-white/[0.05] text-[#1A1A1A] dark:text-[#EFEFEF] shadow-[0_20px_40px_rgba(0,0,0,0.02)]"
              }`}>
                
                <div className="flex justify-between items-start mb-12">
                  <div className={`p-4 rounded-none border ${exp.isHighlight ? "bg-white/5 border-white/10" : "bg-[#F9F8F6] dark:bg-[#121212] border-black/5"}`}>
                    <exp.icon size={20} className={exp.isHighlight ? "text-[#8E7F72]" : "text-[#8E7F72]"} strokeWidth={1.2} />
                  </div>
                  <div className={`font-sans text-[9px] font-black uppercase tracking-[0.2em] px-3 py-1 border ${exp.isHighlight ? "border-[#8E7F72] text-[#8E7F72]" : "border-gray-200 dark:border-white/10 text-gray-400"}`}>
                    {exp.period}
                  </div>
                </div>

                <div className="space-y-4 whitespace-normal">
                  <h3 className={`text-3xl md:text-4xl font-light tracking-tight leading-tight ${exp.isHighlight ? "italic text-white" : "text-[#1A1A1A] dark:text-white"}`}>
                    {exp.role}
                  </h3>
                  
                  <div className="flex items-center gap-2 font-sans text-[11px] font-bold uppercase tracking-widest text-[#8E7F72]">
                    <span className="h-[1px] w-4 bg-[#8E7F72]" />
                    {exp.company}
                  </div>

                  <p className={`font-sans text-sm font-light leading-relaxed pt-8 border-t mt-6 ${
                    exp.isHighlight ? "border-white/10 text-gray-400" : "border-black/5 dark:border-white/5 text-gray-500"
                  }`}>
                    {exp.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* EDGE GRADIENTS (Smooth fade into Alabaster background) */}
        <div className="absolute inset-y-0 left-0 w-48 bg-gradient-to-r from-[#F9F8F6] dark:from-[#121212] to-transparent z-20 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-48 bg-gradient-to-l from-[#F9F8F6] dark:from-[#121212] to-transparent z-20 pointer-events-none" />
      </div>
    </section>
  );
};

export default Experience;