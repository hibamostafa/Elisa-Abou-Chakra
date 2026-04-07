import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact"; // Import the new component

const Index = () => {
  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-[#F4F2F0] dark:bg-[#1A1A1A] transition-colors duration-500">
      <Navbar />
      
      <section id="hero"><Hero /></section>
      <section id="about"><About /></section>
      <section id="education"><Education /></section>
      <section id="experience"><Experience /></section>
      <section id="projects"><Projects /></section>
      <section id="skills"><Skills /></section>
      
      {/* NEW CONTACT SECTION */}
      <section id="contact">
        <Contact />
      </section>

      {/* SIMPLIFIED FOOTER */}
      <footer className="bg-[#2A2A2A] py-12 border-t border-white/5">
        <div className="container mx-auto px-8">
          <div className="flex flex-col items-center justify-center text-center gap-6">
            <div className="font-serif italic text-white text-xl">
              Elisa <span className="text-[#8E7F72] not-italic font-bold">Abou Chakra</span>
            </div>
            
            <div className="flex flex-col items-center gap-4 text-[9px] font-sans font-bold uppercase tracking-[0.3em] text-gray-500">
              <p>© {currentYear} ALL RIGHTS RESERVED.</p>
              <div className="flex gap-8">
                <span className="hover:text-[#8E7F72] cursor-pointer transition-colors">Privacy Policy</span>
                <span className="hover:text-[#8E7F72] cursor-pointer transition-colors">Terms of Service</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;