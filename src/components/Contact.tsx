import React from "react";
import { Mail, Phone, Linkedin, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

const Contact = () => {
  const contactDetails = [
    {
      icon: <Mail size={18} strokeWidth={1.2} />,
      label: "Email",
      value: "elissabouchakra2003@gmail.com",
      href: "mailto:elissabouchakra2003@gmail.com",
    },
    {
      icon: <Phone size={18} strokeWidth={1.2} />,
      label: "Phone",
      value: "+961 76 958 790",
      href: "tel:+96176958790",
    },
    {
      icon: <Linkedin size={18} strokeWidth={1.2} />,
      label: "LinkedIn",
      value: "Elisa Abou Chakra",
      href: "https://www.linkedin.com/in/elisa-abou-chakra",
    },
  ];

  const fadeInUp = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: "easeInOut" } },
  };

  return (
    <section className="py-32 bg-[#F9F8F6] dark:bg-[#121212] transition-colors duration-700 font-serif" id="contact">
      <div className="container mx-auto px-8">
        <div className="max-w-6xl mx-auto">
          
          {/* Section Header */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-20 text-center lg:text-left"
          >
            <div className="flex items-center justify-center lg:justify-start gap-4 mb-6">
              <span className="h-[1px] w-8 bg-[#8E7F72]" />
              <span className="text-[#1A1A1A] dark:text-[#EFEFEF] font-sans font-bold text-[10px] uppercase tracking-[0.5em]">
                Get in Touch
              </span>
            </div>
            <motion.h2  className="text-5xl md:text-7xl tracking-tighter text-[#1A1A1A] dark:text-[#EFEFEF] leading-[0.9]">
              Let’s build something <br />
              <span className="italic font-light text-[#8E7F72]">remarkable together.</span>
            </motion.h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            
            {/* LEFT: Contact Information List */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="lg:col-span-7 space-y-4"
            >
              {contactDetails.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  target={item.label === "LinkedIn" ? "_blank" : undefined}
                  rel="noreferrer"
                  className="group flex items-center justify-between p-8 bg-white dark:bg-[#1E1E1E] border border-black/[0.05] dark:border-white/[0.05] shadow-[0_10px_30px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.04)] dark:hover:border-[#8E7F72]/30 transition-all duration-500"
                >
                  <div className="flex items-center gap-6">
                    <div className="w-12 h-12 flex items-center justify-center rounded-full bg-[#F9F8F6] dark:bg-[#121212] border border-[#8E7F72]/20 text-[#8E7F72] group-hover:bg-[#8E7F72] group-hover:text-white transition-all duration-500">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-[9px] font-sans font-bold uppercase tracking-[0.2em] text-gray-400 dark:text-gray-500 mb-1">
                        {item.label}
                      </p>
                      <p className="text-lg md:text-xl text-[#1A1A1A] dark:text-[#EFEFEF] font-medium tracking-tight">
                        {item.value}
                      </p>
                    </div>
                  </div>
                  <div className="p-2 rounded-full opacity-0 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-500">
                    <ArrowUpRight className="text-[#8E7F72]" size={20} />
                  </div>
                </a>
              ))}
            </motion.div>

            {/* RIGHT: Visual Branding Card */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="lg:col-span-5"
            >
              <div className="h-full bg-[#1A1A1A] dark:bg-[#1E1E1E] p-12 flex flex-col justify-between relative overflow-hidden group border border-white/5 shadow-2xl">
                
                {/* Subtle Grain/Texture Overlay */}
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
                
                {/* Animated Decorative Element */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#8E7F72]/20 rounded-full blur-[80px] -mr-32 -mt-32 group-hover:bg-[#8E7F72]/30 transition-all duration-1000" />
                
                <div className="relative z-10 space-y-6">
                  <div className="w-10 h-[1px] bg-[#8E7F72]" />
                  <h3 className="text-white font-serif italic text-4xl leading-tight">
                    Based in <br />
                    <span className="text-[#8E7F72] not-italic font-bold">Lebanon</span>, <br />
                    available for <br /> global impact.
                  </h3>
                </div>

                <div className="relative z-10 pt-12">
                  <p className="text-gray-400 font-sans text-[10px] uppercase tracking-[0.4em] leading-relaxed">
                    Strategy — Growth — Digital Ecosystems
                  </p>
                  <div className="mt-8 flex items-center gap-4">
                    <div className="text-[10px] text-white/40 font-sans tracking-widest uppercase">
                      Local Time: {new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Beirut' })} (GMT+3)
                    </div>
                  </div>
                </div>

                {/* Bottom Watermark */}
                <div className="absolute bottom-8 right-8 text-white/5 font-bold text-7xl select-none">
                  EAC
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;