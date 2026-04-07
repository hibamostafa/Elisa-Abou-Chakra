import { useState, useEffect } from "react";
import { Menu, Linkedin, Mail, Sun, Moon, Instagram, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  
  // Updated logic to ensure Light Mode is the default
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== "undefined") {
      const savedTheme = localStorage.getItem("theme");
      // Only return true if the user has explicitly saved 'dark' previously
      return savedTheme === "dark";
    }
    return false; 
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDark) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80; 
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  const navItems = [
    { label: "About", href: "about" },
    { label: "Education", href: "education" },
    { label: "Experience", href: "experience" },
    { label: "Projects", href: "projects" },
    { label: "Skills", href: "skills" },
    { label: "Contact", href: "contact" }
  ];

  const Logo = ({ mobileMenu = false }: { mobileMenu?: boolean }) => (
    <div 
      className="flex flex-col cursor-pointer group" 
      onClick={() => scrollToSection('hero')}
    >
      <span className={`font-serif text-[#2A2A2A] dark:text-[#EFEFEF] tracking-tighter leading-none ${mobileMenu ? 'text-lg' : 'text-base md:text-lg'} transition-colors italic`}>
        Elisa <span className="text-[#8E7F72] not-italic font-medium">Abou Chakra</span>
      </span>
      <span className="text-[6px] md:text-[7px] text-gray-400 dark:text-gray-500 uppercase tracking-[0.5em] font-sans font-bold mt-1.5 transition-colors">
        Digital Marketing Specialist
      </span>
    </div>
  );

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-1000 ${
      scrolled 
        ? "bg-[#F4F2F0]/80 dark:bg-[#1A1A1A]/80 backdrop-blur-xl py-4 shadow-sm" 
        : "bg-transparent py-8"
    }`}>
      <div className="container mx-auto px-8">
        <div className="flex items-center justify-between">
          
          <div className={`transition-opacity duration-500 ${isOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
            <Logo />
          </div>

          {/* DESKTOP NAV */}
          <div className="hidden lg:flex items-center gap-8">
            <div className="flex items-center">
              {navItems.map((item) => (
                <button
                  key={item.href}
                  onClick={() => scrollToSection(item.href)}
                  className="px-4 py-2 text-[#2A2A2A]/60 dark:text-[#EFEFEF]/60 hover:text-[#8E7F72] transition-all duration-300 font-sans font-bold text-[9px] uppercase tracking-[0.4em] group relative"
                >
                  {item.label}
                  <span className="absolute bottom-1 left-4 right-4 h-[1px] bg-[#8E7F72] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                </button>
              ))}
            </div>
            <button
              onClick={() => setIsDark(!isDark)}
              className="p-2 text-[#2A2A2A] dark:text-[#EFEFEF] hover:text-[#8E7F72] transition-colors"
            >
              {isDark ? <Sun size={14} strokeWidth={1.5} /> : <Moon size={14} strokeWidth={1.5} />}
            </button>
          </div>

          {/* MOBILE TOGGLE */}
          <div className="flex lg:hidden items-center gap-2">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className={`transition-opacity duration-500 ${isOpen ? 'opacity-0' : 'opacity-100'}`}>
                  <Menu className="h-5 w-5 stroke-1" />
                </Button>
              </SheetTrigger>
              
              <SheetContent side="right" className="w-full bg-[#F4F2F0] dark:bg-[#1A1A1A] border-none p-0 flex flex-col z-[150]">
                
                <div className="pt-12 px-10 flex justify-between items-start">
                  <Logo mobileMenu={true} />
                  <SheetClose className="text-[#2A2A2A] dark:text-[#EFEFEF] p-2 hover:text-[#8E7F72] transition-colors">
                    <X size={20} strokeWidth={1} />
                  </SheetClose>
                </div>

                <div className="flex-1 flex flex-col justify-center px-10 space-y-8">
                  {navItems.map((item, index) => (
                    <button
                      key={item.href}
                      onClick={() => scrollToSection(item.href)}
                      className="group flex flex-col items-start w-full text-left"
                    >
                      <span className="font-sans text-[8px] font-bold text-[#8E7F72] mb-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        0{index + 1}
                      </span>
                      <span className="text-3xl font-serif italic text-[#2A2A2A] dark:text-[#EFEFEF] transition-all duration-500 group-hover:text-[#8E7F72]">
                        {item.label}
                      </span>
                    </button>
                  ))}
                </div>

                {/* Sidebar Footer with Theme Toggle */}
                <div className="p-10 space-y-8">
                  <div className="flex items-center justify-between">
                    <div className="flex gap-6">
                      <a 
                        href="https://www.linkedin.com/in/elisa-abou-chakra" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-[#8E7F72] transition-colors"
                      >
                        <Linkedin size={18} strokeWidth={1} />
                      </a>
                      <a href="mailto:elissabouchakra2003@gmail.com" className="text-gray-400 hover:text-[#8E7F72] transition-colors">
                        <Mail size={18} strokeWidth={1} />
                      </a>
                    </div>
                    
                    {/* MOBILE THEME TOGGLE BUTTON */}
                    <button
                      onClick={() => setIsDark(!isDark)}
                      className="flex items-center gap-2 px-3 py-2 rounded-full border border-gray-300 dark:border-gray-700 text-[#2A2A2A] dark:text-[#EFEFEF]"
                    >
                      {isDark ? (
                        <>
                          <Sun size={14} strokeWidth={1.5} />
                          <span className="text-[8px] font-bold uppercase tracking-widest">Light</span>
                        </>
                      ) : (
                        <>
                          <Moon size={14} strokeWidth={1.5} />
                          <span className="text-[8px] font-bold uppercase tracking-widest">Dark</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="text-[8px] font-sans text-gray-400 tracking-[0.4em] uppercase font-bold">
                    Beirut — Lebanon
                  </div>
                </div>

              </SheetContent>
            </Sheet>
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;