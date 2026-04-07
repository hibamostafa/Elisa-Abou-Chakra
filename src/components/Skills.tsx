import React from "react";
import { motion } from "framer-motion";
import { 
  BarChart3, 
  Search, 
  Share2, 
  PenTool, 
  Cpu, 
  Users2, 
  Zap 
} from "lucide-react";

const Skills = () => {
  const skillCategories = [
    {
      title: "Data & Performance",
      icon: BarChart3,
      skills: ["Google Analytics", "KPI Reporting", "Performance Tracking", "Audience Segmentation", "Google Ads"]
    },
    {
      title: "Search Strategy",
      icon: Search,
      skills: ["SEO & SEM", "Keyword Research", "Organic Growth", "Campaign Automation"]
    },
    {
      title: "Social & Content",
      icon: Share2,
      skills: ["FB / IG / LI / TikTok", "Content Marketing", "Email Marketing", "E-commerce Platforms"]
    },
    {
      title: "Creative Suite",
      icon: PenTool,
      skills: ["Adobe Photoshop", "Adobe Illustrator", "Canva", "Creative Direction"]
    },
    {
      title: "Operations & CRM",
      icon: Cpu,
      skills: ["Dynamics 365 Business Central", "Trello", "Microsoft Office", "Google Workspace"]
    },
    {
      title: "Strategic Mindset",
      icon: Users2,
      skills: ["Relationship Building", "Critical Thinking", "Problem-Solving", "Adaptability"]
    }
  ];

  const softSkills = [
    "Organizational Skills", "Teamwork", "Communication", 
    "Time Management", "Attention to Detail", "Creativity", 
    "Collaboration", "Active Listening"
  ];

  return (
    <section className="relative py-32 bg-[#F9F8F6] dark:bg-[#121212] text-[#1A1A1A] dark:text-[#EFEFEF] transition-colors duration-700 overflow-hidden font-serif" id="skills">
      
      {/* --- BACKGROUND ELEMENTS --- */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Architectural Grid Lines - Very faint */}
        <div className="absolute top-0 left-1/4 w-[px] h-full bg-black/[0.03] dark:bg-white/[0.03]" />
        <div className="absolute top-0 left-2/4 w-[px] h-full bg-black/[0.03] dark:bg-white/[0.03]" />
        
        <motion.div 
          initial={{ opacity: 0 }} 
          whileInView={{ opacity: 0.03 }}
          viewport={{ once: true }}
          className="absolute left-10 top-1/2 -translate-y-1/2 text-[25rem] font-black leading-none select-none text-[#8E7F72] dark:text-[#EFEFEF]"
        >
          SKILLS
        </motion.div>
      </div>

      <div className="container mx-auto px-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          
          {/* Header */}
          <div className="mb-24">
            <div className="flex items-center gap-4 mb-8">
              <span className="h-[1px] w-8 bg-[#8E7F72] shrink-0" />
              <span className="font-sans text-[11px] tracking-[0.5em] font-bold text-[#1A1A1A] dark:text-[#EFEFEF] uppercase">
                Technical Mastery
              </span>
            </div>

            <h2 className="text-6xl md:text-8xl leading-[0.85] tracking-tighter">
              Strategic <br />
              <span className="italic font-light text-[#8E7F72]">Capabilities.</span>
            </h2>
          </div>

          {/* SKILLS GRID - Architectural Gap Logic */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-black/[0.08] dark:bg-white/[0.08] border border-black/[0.08] dark:border-white/[0.08] shadow-[0_40px_100px_rgba(0,0,0,0.03)]">
            {skillCategories.map((category, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="bg-[#F9F8F6] dark:bg-[#121212] p-12 hover:bg-white dark:hover:bg-[#1E1E1E] transition-all duration-500 group flex flex-col justify-between h-full"
              >
                <div>
                  <div className="mb-10 flex items-center justify-between">
                    <div className="w-10 h-10 flex items-center justify-center bg-[#1A1A1A] dark:bg-white text-white dark:text-[#1A1A1A] rounded-none">
                       <category.icon size={18} strokeWidth={1.5} />
                    </div>
                    <span className="text-[10px] font-sans font-black text-gray-300 dark:text-gray-700 tracking-widest">0{idx + 1}</span>
                  </div>
                  
                  <h3 className="text-3xl mb-8 italic tracking-tight font-light">{category.title}</h3>
                  
                  <ul className="space-y-4">
                    {category.skills.map((skill, i) => (
                      <li key={i} className="font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-[#5A5A5A] dark:text-gray-400 flex items-center gap-3">
                        <span className="w-1 h-[1px] bg-[#8E7F72]" />
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
                
                {/* Decorative bottom line that expands on hover */}
                <div className="mt-12 h-[1px] w-0 bg-[#8E7F72] group-hover:w-full transition-all duration-700" />
              </motion.div>
            ))}
          </div>

          {/* SOFT SKILLS BAR - Credits Style */}
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-32 pt-16 border-t border-black/[0.08] dark:border-white/[0.08]"
          >
            <div className="grid lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-4 flex items-center gap-4">
                <Zap size={18} className="text-[#8E7F72]" strokeWidth={1.5} />
                <span className="font-sans text-[11px] font-black uppercase tracking-[0.4em] text-[#1A1A1A] dark:text-white">
                  Interpersonal Value
                </span>
              </div>
              <div className="lg:col-span-8 flex flex-wrap gap-x-10 gap-y-6">
                {softSkills.map((skill, i) => (
                  <span 
                    key={i} 
                    className="font-sans text-[12px] text-[#5A5A5A] dark:text-gray-500 hover:text-[#1A1A1A] dark:hover:text-white transition-colors cursor-default italic font-light tracking-wide"
                  >
                    — {skill}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Skills;