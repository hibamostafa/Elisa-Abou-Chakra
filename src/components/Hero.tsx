import React, { useState, useEffect } from "react";
import { Mail, Linkedin, ArrowRight, Zap, BarChart3, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, Variants } from "framer-motion";

const Hero = () => {
  const [displayText, setDisplayText] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const phrases = [
    "Digital Ecosystems for Growth",
    "Campaigns that Lead Markets",
    "Data-Driven E-commerce Scaling",
    "Global Reach, Multilingual Edge"
  ];

  // Helper for smooth scrolling within the page
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: 'smooth'
      });
    }
  };

  useEffect(() => {
    const currentPhrase = phrases[phraseIndex];
    const typingSpeed = isDeleting ? 25 : 50; 
    const pauseDuration = 3500;

    const timer = setTimeout(() => {
      if (!isDeleting && displayText === currentPhrase) {
        setTimeout(() => setIsDeleting(true), pauseDuration);
      } else if (isDeleting && displayText === "") {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % phrases.length);
      } else {
        setDisplayText(
          isDeleting 
            ? currentPhrase.substring(0, displayText.length - 1) 
            : currentPhrase.substring(0, displayText.length + 1)
        );
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, phraseIndex]);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
  };

  const fadeInUp: Variants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <section className="relative min-h-screen flex items-center bg-[#F4F2F0] dark:bg-[#1A1A1A] text-[#2A2A2A] dark:text-[#EFEFEF] transition-colors duration-700 overflow-hidden font-serif pt-20 md:pt-24">
      
      {/* --- BACKGROUND ELEMENTS --- */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] " />
        
        <div className="absolute top-0 right-0 w-full md:w-1/3 h-full bg-[#B8A99A] dark:bg-[#252525] opacity-10 md:opacity-100 border-l border-black/[0.03] dark:border-white/[0.03] transition-colors" />
        
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 0.04 }} 
          className="absolute -right-10 md:-right-20 top-1/2 -translate-y-1/2 text-[20rem] md:text-[40rem] font-bold leading-none select-none text-[#2A2A2A] dark:text-[#EFEFEF] hidden sm:block"
        >
          E
        </motion.div>
      </div>

      <div className="container mx-auto px-6 md:px-8 relative z-10">
        <motion.div 
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center" 
          variants={containerVariants} 
          initial="hidden" 
          animate="visible"
        >
          
          <div className="lg:col-span-7 space-y-8 md:space-y-12">
            
            {/* TYPEWRITER TAGLINE */}
            <motion.div variants={fadeInUp} className="flex items-center gap-3 md:gap-4 min-h-[1.5rem]">
              <span className="h-[1px] w-6 md:w-8 bg-[#8E7F72] shrink-0" />
              <span className="font-sans text-[10px] md:text-[12px] tracking-[0.3em] md:tracking-[0.4em] font-bold text-[#2A2A2A] dark:text-[#EFEFEF] uppercase flex items-center leading-none">
                {displayText}
                <span className="ml-1 w-[2px] h-3 bg-[#8E7F72] animate-pulse" />
              </span>
            </motion.div>

            {/* MAIN TYPOGRAPHIC FOCUS */}
            <div className="space-y-4 md:space-y-8">
              <motion.h1 variants={fadeInUp} className="text-5xl sm:text-7xl md:text-8xl lg:text-[9rem] leading-[0.95] md:leading-[0.85] tracking-tighter">
                Digital <br />
                <span className="italic font-light text-[#8E7F72] block text-[0.7em] md:text-[0.65em]">
                  Marketing Pro
                </span>
              </motion.h1>
              
              <motion.p variants={fadeInUp} className="font-sans text-base md:text-xl text-gray-500 dark:text-gray-400 max-w-xl leading-relaxed font-light">
                Architecting high-performing campaigns across 
                <span className="text-[#2A2A2A] dark:text-[#EFEFEF] font-medium italic border-b border-[#8E7F72]/30 mx-1"> 
                  SEO, SEM, and E-commerce 
                </span> 
                to scale influence.
              </motion.p>
            </div>

            {/* HORIZONTAL INFO BAR */}
            <motion.div variants={fadeInUp} className="pt-8 md:pt-12 border-t border-black/5 dark:border-white/5 flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-y-8 gap-x-12">
              <div className="flex items-center gap-6 md:gap-8 w-full sm:w-auto justify-between sm:justify-start">
                {/* Scroll to Contact */}
                <Button 
                  onClick={() => scrollToSection('contact')}
                  className="bg-[#2A2A2A] dark:bg-[#EFEFEF] hover:bg-[#8E7F72] dark:hover:bg-[#8E7F72] text-white dark:text-[#1A1A1A] rounded-none px-8 md:px-12 py-6 md:py-7 text-[10px] font-sans uppercase tracking-[0.3em] transition-all duration-500"
                >
                  Get In Touch
                </Button>
                
                <div className="flex gap-5">
                  {/* Actual LinkedIn Link */}
                  <a 
                    href="https://www.linkedin.com/in/elisa-abou-chakra" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-gray-400 hover:text-[#8E7F72] transition-colors"
                  >
                    <Linkedin size={18} strokeWidth={1} />
                  </a>
                  {/* Actual Email Link */}
                  <a href="mailto:elissabouchakra2003@gmail.com" className="text-gray-400 hover:text-[#8E7F72] transition-colors">
                    <Mail size={20} strokeWidth={1.2} />
                  </a>
                </div>
              </div>

              <div className="flex gap-12">
                <div className="space-y-1">
                  <p className="font-sans text-[9px] uppercase tracking-widest text-gray-400 font-bold">Languages</p>
                  <div className="flex gap-2 text-[11px] font-sans font-bold text-[#8E7F72]">
                    <span>DE</span> <span className="opacity-20 text-gray-400">|</span>
                    <span>EN</span> <span className="opacity-20 text-gray-400">|</span>
                    <span>AR</span>
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="font-sans text-[9px] uppercase tracking-widest text-gray-400 font-bold">Location</p>
                  <p className="text-[11px] font-sans font-bold uppercase tracking-tight">Beirut, Lebanon</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* RIGHT STRATEGY CARD */}
          <div className="lg:col-span-5 lg:pt-10">
            <motion.div 
              variants={fadeInUp} 
              className="relative p-1 bg-white dark:bg-[#252525] shadow-[20px_20px_60px_-15px_rgba(0,0,0,0.08)] dark:shadow-none transition-all duration-700"
            >
              <div className="border border-black/[0.05] dark:border-white/[0.05] p-6 md:p-10">
                <h3 className="text-xl md:text-2xl italic mb-8 md:mb-10 tracking-tight text-[#2A2A2A] dark:text-white">Core Specialties</h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8 md:gap-y-12 font-sans">
                  {[
                    { icon: BarChart3, label: "SEO Strategy", desc: "Data-driven performance." },
                    { icon: Zap, label: "Content", desc: "High-impact storytelling." },
                    { icon: Globe, label: "E-Commerce", desc: "Funnel optimization." },
                    { icon: Mail, label: "Campaigns", desc: "Strategic reach." }
                  ].map((skill, i) => (
                    <div key={i} className="space-y-2 group">
                      <div className="w-8 h-8 flex items-center justify-center rounded-full bg-[#B8A99A]/10 text-[#8E7F72]">
                        <skill.icon size={14} strokeWidth={1.5} />
                      </div>
                      <div>
                        <p className="text-[9px] font-bold uppercase tracking-[0.2em] mb-1">{skill.label}</p>
                        <p className="text-[10px] text-gray-400 dark:text-gray-500 font-light leading-snug">{skill.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Scroll to Experience Timeline */}
                <div 
                  onClick={() => scrollToSection('experience')}
                  className="mt-10 md:mt-14 pt-6 md:pt-8 border-t border-black/5 dark:border-white/5 flex items-center justify-between group cursor-pointer"
                >
                  <span className="text-[9px] font-sans font-bold uppercase tracking-[0.3em] text-gray-400 group-hover:text-[#2A2A2A] dark:group-hover:text-white transition-colors">View Timeline</span>
                  <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform text-[#8E7F72]" />
                </div>
              </div>
            </motion.div>
          </div>

        </motion.div>
      </div>
    </section>
  );
};

export default Hero;