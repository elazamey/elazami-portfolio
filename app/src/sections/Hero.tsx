import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, Play, Phone } from 'lucide-react';
import gsap from 'gsap';

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Headline character animation
      if (headlineRef.current) {
        const chars = headlineRef.current.querySelectorAll('.char');
        gsap.fromTo(
          chars,
          { y: 100, rotateX: -90, opacity: 0 },
          {
            y: 0,
            rotateX: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.03,
            ease: 'expo.out',
            delay: 0.3,
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Split headline into characters
  const headline = 'هندسة الألوان.. فن الطباعة';
  const chars = headline.split('');

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-bg-beige via-white to-bg-beige"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, #1a1a1a 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      {/* CMYK Floating Elements */}
      <motion.div
        className="absolute top-20 left-10 w-32 h-32 rounded-full bg-cmyk-cyan/10 blur-3xl"
        animate={{
          x: [0, 30, 0],
          y: [0, -20, 0],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-40 right-20 w-40 h-40 rounded-full bg-cmyk-magenta/10 blur-3xl"
        animate={{
          x: [0, -20, 0],
          y: [0, 30, 0],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute top-1/2 left-1/3 w-24 h-24 rounded-full bg-cmyk-yellow/10 blur-3xl"
        animate={{
          x: [0, 20, 0],
          y: [0, -30, 0],
        }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.div style={{ y, opacity }} className="relative z-10 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-0">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center min-h-screen">
            {/* Content */}
            <div className="order-2 lg:order-1 text-center lg:text-right pt-20 lg:pt-0">
              {/* Headline */}
              <h1
                ref={headlineRef}
                className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-display font-bold text-primary-dark leading-tight mb-6"
                style={{ perspective: '1000px' }}
              >
                {chars.map((char, index) => (
                  <span
                    key={index}
                    className="char inline-block"
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    {char === ' ' ? '\u00A0' : char}
                  </span>
                ))}
              </h1>

              {/* Subheadline */}
              <motion.p
                initial={{ opacity: 0, y: 20, filter: 'blur(20px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ delay: 0.9, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="text-xl sm:text-2xl text-gray-dark font-display font-medium mb-6"
              >
                نحول رؤيتك الفنية إلى واقع مطبعي بأعلى دقة
              </motion.p>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, clipPath: 'inset(0 100% 0 0)' }}
                animate={{ opacity: 1, clipPath: 'inset(0 0% 0 0)' }}
                transition={{ delay: 1.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="text-base sm:text-lg text-gray-medium leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0"
              >
                في Celia.co، نجمع بين دقة الهندسة وجمال الفن. نحن لا نصمم فقط، بل نجهز
                عملك الفني ليكون قابلاً للتنفيذ المطبعي بأعلى جودة وأقل تكلفة.
              </motion.p>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.3, duration: 0.6 }}
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              >
                <motion.button
                  onClick={() => scrollToSection('#contact')}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex items-center justify-center gap-2 bg-primary-dark text-white px-8 py-4 rounded-full text-base font-medium hover:shadow-xl hover:shadow-cmyk-cyan/30 transition-all duration-300 animate-glow"
                >
                  <Phone className="w-5 h-5" />
                  <span>اطلب استشارة مجانية</span>
                </motion.button>

                <motion.button
                  onClick={() => scrollToSection('#portfolio')}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex items-center justify-center gap-2 bg-white text-primary-dark border-2 border-primary-dark px-8 py-4 rounded-full text-base font-medium hover:bg-primary-dark hover:text-white transition-all duration-300"
                >
                  <Play className="w-5 h-5" />
                  <span>شاهد أعمالنا</span>
                </motion.button>
              </motion.div>
            </div>

            {/* Hero Image */}
            <motion.div
              initial={{ opacity: 0, x: 100, rotateY: 45 }}
              animate={{ opacity: 1, x: 0, rotateY: 0 }}
              transition={{ delay: 0.5, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="order-1 lg:order-2 relative"
              style={{ perspective: '1000px' }}
            >
              <div className="relative animate-float">
                {/* Main Image */}
                <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=1000&fit=crop"
                    alt="Screen Printing Workshop"
                    className="w-full h-auto object-cover"
                  />
                  
                  {/* Overlay Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/30 via-transparent to-transparent" />
                  
                  {/* CMYK Corner Accents */}
                  <div className="absolute top-4 right-4 w-12 h-12 bg-cmyk-cyan rounded-full opacity-80" />
                  <div className="absolute top-8 right-8 w-8 h-8 bg-cmyk-magenta rounded-full opacity-80" />
                  <div className="absolute top-12 right-12 w-6 h-6 bg-cmyk-yellow rounded-full opacity-80" />
                </div>

                {/* Floating Stats Card */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.5, duration: 0.6, ease: [0.175, 0.885, 0.32, 1.275] }}
                  className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-4 sm:p-6"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-cmyk-cyan to-cmyk-magenta rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-lg">+</span>
                    </div>
                    <div>
                      <p className="text-2xl sm:text-3xl font-display font-bold text-primary-dark">500</p>
                      <p className="text-sm text-gray-medium">تصميم مفصول</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.button
          onClick={() => scrollToSection('#services')}
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-2 text-gray-medium hover:text-primary-dark transition-colors"
        >
          <span className="text-sm font-medium">اكتشف المزيد</span>
          <ArrowDown className="w-5 h-5" />
        </motion.button>
      </motion.div>

      {/* CMYK Bottom Bar */}
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        transition={{ delay: 1.5, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="absolute bottom-0 left-0 right-0 h-2 flex"
      >
        <div className="flex-1 bg-cmyk-cyan animate-cmyk-pulse" />
        <div className="flex-1 bg-cmyk-magenta animate-cmyk-pulse" style={{ animationDelay: '0.5s' }} />
        <div className="flex-1 bg-cmyk-yellow animate-cmyk-pulse" style={{ animationDelay: '1s' }} />
        <div className="flex-1 bg-cmyk-black" />
      </motion.div>
    </section>
  );
}
