import { useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Palette, PenTool, Image, MessageCircle } from 'lucide-react';
import gsap from 'gsap';

const services = [
  {
    icon: Palette,
    title: 'فصل ألوان احترافي',
    description: 'فصل دقيق للألوان باستخدام تقنيات Spot Colors و CMYK و Simulated Process',
    color: 'from-cmyk-cyan to-cmyk-magenta',
    bgColor: 'bg-cmyk-cyan/10',
  },
  {
    icon: PenTool,
    title: 'تصميم جرافيكي',
    description: 'تصميم هويات بصرية وشعارات ورسومات جاهزة للطباعة',
    color: 'from-cmyk-magenta to-cmyk-yellow',
    bgColor: 'bg-cmyk-magenta/10',
  },
  {
    icon: Image,
    title: 'معالجة الصور',
    description: 'معالجة احترافية للصور بنظام Halftone بدقة متناهية',
    color: 'from-cmyk-yellow to-cmyk-cyan',
    bgColor: 'bg-cmyk-yellow/10',
  },
  {
    icon: MessageCircle,
    title: 'استشارات طباعة',
    description: 'استشارات فنية لتحسين جودة الطباعة وتقليل التكلفة',
    color: 'from-cmyk-cyan to-cmyk-black',
    bgColor: 'bg-gray-200',
  },
];

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  useEffect(() => {
    if (isInView && titleRef.current) {
      const words = titleRef.current.querySelectorAll('.word');
      gsap.fromTo(
        words,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'expo.out',
        }
      );
    }
  }, [isInView]);

  const titleWords = ['الخدمات'];

  return (
    <section
      ref={sectionRef}
      id="services"
      className="py-24 lg:py-32 bg-white relative overflow-hidden"
    >
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-cmyk-cyan/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-cmyk-magenta/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2
            ref={titleRef}
            className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-primary-dark mb-6"
          >
            {titleWords.map((word, index) => (
              <span key={index} className="word inline-block ml-2">
                {word}
              </span>
            ))}
          </h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="text-lg sm:text-xl text-gray-medium max-w-2xl mx-auto"
          >
            حلول متكاملة من التصميم إلى الطباعة
          </motion.p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, rotateY: index % 2 === 0 ? -90 : 90 }}
              animate={isInView ? { opacity: 1, rotateY: 0 } : {}}
              transition={{
                delay: 0.4 + index * 0.15,
                duration: 0.8,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{ y: -10 }}
              className="group relative"
              style={{ perspective: '800px' }}
            >
              <div
                className={`relative bg-white rounded-2xl p-6 lg:p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 overflow-hidden h-full`}
              >
                {/* Hover Gradient Border */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                />

                {/* Icon */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : {}}
                  transition={{
                    delay: 0.6 + index * 0.15,
                    duration: 0.6,
                    ease: [0.175, 0.885, 0.32, 1.275],
                  }}
                  className={`w-16 h-16 rounded-2xl ${service.bgColor} flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500`}
                >
                  <service.icon className="w-8 h-8 text-primary-dark" />
                </motion.div>

                {/* Content */}
                <h3 className="text-xl font-display font-bold text-primary-dark mb-3 group-hover:text-cmyk-cyan transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-gray-medium leading-relaxed text-sm">
                  {service.description}
                </p>

                {/* Learn More Link */}
                <div className="mt-6 flex items-center gap-2 text-primary-dark font-medium text-sm opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                  <span>اكتشف المزيد</span>
                  <svg
                    className="w-4 h-4 transform group-hover:translate-x-1 transition-transform"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
