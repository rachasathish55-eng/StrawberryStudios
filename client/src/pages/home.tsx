import { useEffect } from "react";
import Navbar from "@/components/ui/navbar";
import Hero from "@/components/sections/hero";
import About from "@/components/sections/about";
import Cocomam from "@/components/sections/cocomam";
import Technology from "@/components/sections/technology";
import Team from "@/components/sections/team";
import Partners from "@/components/sections/partners";
import Contact from "@/components/sections/contact";
import Footer from "@/components/sections/footer";

export default function Home() {
  useEffect(() => {
    // Scroll animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
          entry.target.classList.add('slide-in-from-bottom-4');
          entry.target.classList.add('fade-in');
          entry.target.classList.add('duration-700');
        }
      });
    }, observerOptions);
    
    document.querySelectorAll('.scroll-animate').forEach(el => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Cocomam />
      <Technology />
      <Team />
      <Partners />
      <Contact />
      <Footer />
    </div>
  );
}
