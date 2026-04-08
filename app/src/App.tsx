import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Navbar from './sections/Navbar';
import Hero from './sections/Hero';
import Services from './sections/Services';
import BeforeAfter from './sections/BeforeAfter';
import Portfolio from './sections/Portfolio';
import Testimonials from './sections/Testimonials';
import Articles from './sections/Articles';
import About from './sections/About';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

function App() {
  useEffect(() => {
    // Smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';

    // Initialize ScrollTrigger
    ScrollTrigger.refresh();

    // Cleanup
    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <div className="min-h-screen bg-bg-beige" dir="rtl">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <BeforeAfter />
        <Portfolio />
        <Testimonials />
        <Articles />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
