import React from "react";
import { ArrowRight, Globe, TrendingUp, Search, Megaphone, CheckCircle2 } from "lucide-react";
import { motion, Variants } from "framer-motion";

const About = () => {
  const stats = [
    { label: "Global Reach", value: "DE | EN | AR", icon: Globe },
    { label: "Growth Scale", value: "+85% SEO", icon: TrendingUp },
    { label: "Execution", value: "10+ Campaigns", icon: Megaphone },
    { label: "Visibility", value: "SEO/SEM Expert", icon: Search }
  ];

  const fadeInUp: Variants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <section className="relative py-32 bg-[#F9F8F6] dark:bg-[#121212] text-[#1A1A1A] dark:text-[#EFEFEF] transition-colors duration-700 overflow-hidden font-serif" id="about">
      
      {/* --- BACKGROUND ELEMENTS --- */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Architectural Sidebar Panel */}
        <div className="absolute top-0 left-0 w-1/3 h-full bg-[#B8A99A]/5 dark:bg-white/5 border-r border-black/[0.03] dark:border-white/[0.03] transition-colors" />
        
        {/* Large Decorative Watermark */}
        <motion.div 
          initial={{ opacity: 0 }} 
          whileInView={{ opacity: 0.04 }}
          viewport={{ once: true }}
          className="absolute -left-20 bottom-0 text-[40rem] font-bold leading-none select-none text-[#8E7F72] dark:text-[#EFEFEF]"
        >
          A
        </motion.div>
      </div>

      <div className="container mx-auto px-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          
          <div className="grid lg:grid-cols-12 gap-16 items-start">
            
            {/* LEFT COLUMN: Narrative */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="lg:col-span-7 space-y-12"
            >
              {/* Tagline */}
              <div className="flex items-center gap-4">
                <span className="h-[1px] w-8 bg-[#8E7F72] shrink-0" />
                <span className="font-sans text-[11px] tracking-[0.4em] font-bold text-[#1A1A1A] dark:text-[#EFEFEF] uppercase">
                  The Mind Behind the Strategy
                </span>
              </div>

              {/* Headline */}
              <motion.h2 variants={fadeInUp} className="text-6xl md:text-8xl leading-[0.85] tracking-tighter">
                Bridging Cultures <br />
                <span className="italic font-light text-[#8E7F72]">Digital Impact.</span>
              </motion.h2>

              {/* Story Paragraphs */}
              <motion.div variants={fadeInUp} className="space-y-8 font-sans text-lg text-[#5A5A5A] dark:text-gray-400 font-light leading-relaxed">
                <p>
                  As a Lebanese-German professional, I’ve always lived at the intersection of different worlds. This multicultural perspective has shaped my approach to digital marketing: it’s not just about reaching an audience; it’s about <span className="text-[#1A1A1A] dark:text-[#EFEFEF] font-medium italic border-b border-[#8E7F72]/30">understanding the human story</span> behind the data.
                </p>
                
                <p>
                  My expertise lies in building integrated digital ecosystems. Whether it’s optimizing a brand’s visibility through SEO and SEM or crafting social media growth strategies, I focus on measurable results. My goal is to turn complex analytics into clear, actionable growth.
                </p>

                <p>
                  Being trilingual in <span className="text-[#1A1A1A] dark:text-[#EFEFEF] font-medium uppercase text-xs tracking-[0.2em] bg-[#8E7F72]/10 px-2 py-1">German, English, and Arabic</span> allows me to navigate global markets with ease. I specialize in bridging the gap between creative content and technical performance.
                </p>
              </motion.div>

              {/* Stats Row */}
              <motion.div variants={fadeInUp} className="pt-12 border-t border-black/10 dark:border-white/10 grid grid-cols-2 md:grid-cols-4 gap-8">
                {stats.map((stat, i) => (
                  <div key={i} className="space-y-2">
                    <p className="font-sans text-[9px] uppercase tracking-widest text-gray-400 dark:text-gray-500 font-bold">{stat.label}</p>
                    <p className="text-[13px] font-sans font-bold uppercase text-[#8E7F72]">{stat.value}</p>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* RIGHT COLUMN: Framed Detail Card */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="lg:col-span-5 lg:sticky lg:top-32"
            >
              <motion.div 
                variants={fadeInUp} 
                className="relative p-4 bg-white dark:bg-[#1E1E1E] shadow-[0_40px_100px_rgba(0,0,0,0.05)] dark:shadow-none border border-black/[0.03] dark:border-white/[0.05] transition-all duration-700"
              >
                <div className="border border-black/[0.05] dark:border-white/[0.05] p-10 space-y-10">
                  
                  <div className="space-y-2">
                    <h3 className="text-2xl italic tracking-tight">Strategic Mission</h3>
                    <div className="h-[1px] w-12 bg-[#8E7F72]" />
                  </div>

                  <div className="space-y-6 font-sans">
                    {[
                      "Data-driven growth & funnel optimization",
                      "Cross-cultural brand positioning",
                      "Integrated multi-channel campaigns",
                      "Trilingual market expansion"
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-4 group">
                        <CheckCircle2 size={14} className="text-[#8E7F72] opacity-60 group-hover:opacity-100 transition-opacity" />
                        <span className="text-[12px] text-[#5A5A5A] dark:text-gray-400 font-light tracking-wide">{item}</span>
                      </div>
                    ))}
                  </div>

                  {/* Profile Identification */}
                  <div className="pt-8 border-t border-black/5 dark:border-white/5 flex items-center gap-5">
                    <div className="w-12 h-12 bg-[#F9F8F6] dark:bg-[#121212] border border-[#8E7F72]/20 flex items-center justify-center font-sans font-bold text-[#8E7F72]">
                      EA
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest mb-1 text-[#1A1A1A] dark:text-white">Elisa Abou Chakra</p>
                      <p className="text-[11px] text-gray-400 dark:text-gray-500 font-light italic">Digital Marketing Specialist</p>
                    </div>
                  </div>

                  {/* Download Action */}
                  <div className="mt-8 flex items-center justify-between group cursor-pointer border-t border-black/5 dark:border-white/5 pt-8">
                    <span className="text-[9px] font-sans font-bold uppercase tracking-[0.3em] text-gray-400 group-hover:text-[#1A1A1A] dark:group-hover:text-white transition-colors">Download CV</span>
                    <div className="p-2 rounded-full group-hover:bg-[#F9F8F6] dark:group-hover:bg-white/5 transition-colors">
                      <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform text-[#8E7F72]" />
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default About;