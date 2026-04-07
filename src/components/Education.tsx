import React from "react";
import { Award, GraduationCap } from "lucide-react";
import { motion, Variants } from "framer-motion";

const Education = () => {
  const educationData = [
    {
      year: "2025",
      title: "Certified Digital Marketing Professional",
      institution: "Intoact",
      location: "Beirut, Lebanon",
      description: "Comprehensive certification covering SEO, SEM, Analytics, and Content Strategy.",
      isHighlight: true
    },
    {
      year: "2023",
      title: "College Specialized in Economics",
      institution: "Vocational School Cadenberge",
      location: "Germany",
      description: "Advanced focus on economic theory, business structures, and market dynamics.",
      isHighlight: false
    },
    {
      year: "2022",
      title: "Economics Program, Business & Administration",
      institution: "Vocational School Cadenberge",
      location: "Germany",
      description: "Foundation in administrative management and organizational economics.",
      isHighlight: false
    },
    {
      year: "2021",
      title: "One-Year Office Management Program",
      institution: "Vocational School Cuxhaven",
      location: "Germany",
      description: "Specialized training in professional communication and operational workflow.",
      isHighlight: false
    }
  ];

  const fadeInUp: Variants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <section className="relative py-32 bg-[#F9F8F6] dark:bg-[#121212] text-[#1A1A1A] dark:text-[#EFEFEF] transition-colors duration-700 overflow-hidden font-serif" id="education">
      
      {/* --- BACKGROUND ELEMENTS --- */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Architectural Sidebar Panel */}
        <div className="absolute top-0 left-0 w-1/3 h-full bg-[#B8A99A]/5 dark:bg-white/5 border-r border-black/[0.03] dark:border-white/[0.03] transition-colors" />
        
        {/* Large Faint Watermark */}
        <motion.div 
          initial={{ opacity: 0 }} 
          whileInView={{ opacity: 0.04 }}
          viewport={{ once: true }}
          className="absolute right-10 top-0 text-[30rem] font-bold leading-none select-none text-[#8E7F72] dark:text-[#EFEFEF]"
        >
          EDU
        </motion.div>
      </div>

      <div className="container mx-auto px-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          
          <div className="grid lg:grid-cols-12 gap-16 items-start">
            
            {/* LEFT COLUMN: Section Branding (Sticky) */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="lg:col-span-5 lg:sticky lg:top-32 space-y-10"
            >
              <div className="flex items-center gap-4">
                <span className="h-[1px] w-8 bg-[#8E7F72] shrink-0" />
                <span className="font-sans text-[11px] tracking-[0.4em] font-bold text-[#1A1A1A] dark:text-[#EFEFEF] uppercase">
                  Academic Foundation
                </span>
              </div>

              <h2 className="text-6xl md:text-8xl leading-[0.85] tracking-tighter">
                Education & <br />
                <span className="italic font-light text-[#8E7F72]">Expertise.</span>
              </h2>

              <p className="font-sans text-lg text-[#5A5A5A] dark:text-gray-400 font-light leading-relaxed max-w-md">
                A trilingual educational background across Germany and Lebanon, focusing on economic structures and modern digital strategy.
              </p>

              {/* Latest Milestone Feature Box */}
              <div className="p-8 border border-[#8E7F72]/20 bg-white/50 dark:bg-white/[0.02] backdrop-blur-sm shadow-[0_20px_50px_rgba(0,0,0,0.03)] dark:shadow-none">
                <div className="flex items-center gap-4 text-[#8E7F72]">
                  <Award size={24} strokeWidth={1} />
                  <span className="font-sans text-[10px] uppercase tracking-[0.3em] font-black">2025 Certification</span>
                </div>
                <p className="mt-3 font-serif text-xl italic text-[#1A1A1A] dark:text-white">Intoact Digital Marketing</p>
                <p className="text-[10px] font-sans uppercase tracking-widest text-gray-400 mt-1">Beirut, Lebanon</p>
              </div>
            </motion.div>

            {/* RIGHT COLUMN: The Timeline */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="lg:col-span-7"
            >
              {educationData.map((edu, index) => (
                <motion.div 
                  key={index}
                  variants={fadeInUp}
                  className={`group relative p-10 border-b border-black/[0.05] dark:border-white/[0.05] transition-all duration-500 hover:bg-white dark:hover:bg-[#1E1E1E] ${edu.isHighlight ? 'bg-white/40 dark:bg-white/[0.01]' : ''}`}
                >
                  <div className="flex flex-col md:flex-row md:items-start gap-8">
                    {/* Date Side */}
                    <div className="md:w-24 flex-shrink-0 pt-1">
                       <span className="font-sans text-[15px] font-black text-[#8E7F72] tracking-tighter">
                         {edu.year}
                       </span>
                    </div>

                    {/* Content Side */}
                    <div className="flex-grow">
                      <div className="flex items-center gap-3 mb-3">
                         <span className="text-[9px] font-sans font-bold uppercase tracking-[0.3em] text-gray-400">
                           {edu.location}
                         </span>
                         {edu.isHighlight && (
                           <div className="px-2 py-0.5 bg-[#8E7F72]/10 text-[#8E7F72] text-[8px] font-sans font-bold uppercase tracking-widest">
                             Highlight
                           </div>
                         )}
                      </div>
                      
                      <h3 className="text-3xl md:text-4xl font-light mb-3 text-[#1A1A1A] dark:text-[#EFEFEF] group-hover:text-[#8E7F72] transition-colors duration-500 italic leading-[1.1]">
                        {edu.title}
                      </h3>
                      
                      <p className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] mb-4 text-[#8E7F72]">
                        {edu.institution}
                      </p>
                      
                      <p className="font-sans text-sm text-[#5A5A5A] dark:text-gray-400 font-light leading-relaxed max-w-xl">
                        {edu.description}
                      </p>
                    </div>

                    {/* Decorative Cap on Hover */}
                    <div className="absolute right-10 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 group-hover:translate-x-4 transition-all duration-700 pointer-events-none">
                       <GraduationCap size={40} strokeWidth={0.5} className="text-[#8E7F72]/10" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;