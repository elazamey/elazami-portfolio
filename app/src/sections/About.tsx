import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Facebook, Instagram, Linkedin, Palette } from 'lucide-react';
import gsap from 'gsap';

const stats = [
  { value: 500, suffix: '+', label: 'تصميم مفصول' },
  { value: 10, suffix: '+', label: 'سنوات خبرة' },
  { value: 300, suffix: '+', label: 'عميل سعيد' },
  { value: 50, suffix: 'K+', label: 'لون موفر' },
];

const socialLinks = [
  { icon: Facebook, href: '#', label: 'Facebook', color: 'hover:bg-blue-600' },
  { icon: Instagram, href: '#', label: 'Instagram', color: 'hover:bg-pink-600' },
  { icon: Linkedin, href: '#', label: 'LinkedIn', color: 'hover:bg-blue-700' },
  { icon: Palette, href: '#', label: 'Behance', color: 'hover:bg-blue-500' },
];

function CountUp({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      const duration = 1500;
      const startTime = Date.now();
      const animate = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeOut = 1 - Math.pow(1 - progress, 3);
        setCount(Math.floor(target * easeOut));
        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };
      requestAnimationFrame(animate);
    }
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  useEffect(() => {
    if (isInView && imageRef.current) {
      gsap.fromTo(
        imageRef.current,
        { clipPath: 'circle(0% at 50% 50%)' },
        {
          clipPath: 'circle(100% at 50% 50%)',
          duration: 1,
          ease: 'expo.out',
        }
      );
    }
  }, [isInView]);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="py-24 lg:py-32 bg-bg-beige relative overflow-hidden"
    >
      {/* Background Decoration */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-cmyk-cyan/5 rounded-full blur-3xl -translate-y-1/2" />
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-cmyk-magenta/5 rounded-full blur-3xl -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div
              ref={imageRef}
              className="relative rounded-3xl overflow-hidden shadow-2xl"
              style={{ clipPath: 'circle(0% at 50% 50%)' }}
            >
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=800&fit=crop"
                alt="Sayed El-Azami"
                className="w-full h-auto object-cover"
              />
              
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/30 to-transparent" />
            </div>

            {/* Floating Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.8, duration: 0.6, ease: [0.175, 0.885, 0.32, 1.275] }}
              className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-4"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-cmyk-cyan to-cmyk-magenta rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-xl">S</span>
                </div>
                <div>
                  <p className="font-display font-bold text-primary-dark">سيد العزامي</p>
                  <p className="text-sm text-gray-medium">مؤسس Celia.co</p>
                </div>
              </div>
            </motion.div>

            {/* Decorative Elements */}
            <div className="absolute -top-4 -left-4 w-24 h-24 border-4 border-cmyk-cyan/30 rounded-2xl -z-10" />
            <div className="absolute -bottom-4 -right-4 w-32 h-32 border-4 border-cmyk-magenta/30 rounded-full -z-10" />
          </motion.div>

          {/* Content */}
          <div>
            <motion.h2
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-primary-dark mb-4"
            >
              من أنا؟
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="mb-6"
            >
              <h3 className="text-2xl font-display font-bold text-primary-dark mb-2">
                سيد العزامي
              </h3>
              <p className="text-lg text-cmyk-cyan font-medium">
                مؤسس Celia.co - خبير فصل ألوان
              </p>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="text-gray-medium leading-relaxed mb-8 text-lg"
            >
              أعمل في مجال التصميم الجرافيكي وفصل ألوان طباعة السلك سكرين منذ أكثر من 10
              سنوات. أؤمن بأن الفصل الاحترافي هو عقل عملية الطباعة، وأن التدخل اليدوي
              الدقيق هو ما يفرق بين البراند العالمي ومجرد تيشرت مطبوع.
            </motion.p>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{
                    delay: 0.8 + index * 0.1,
                    duration: 0.5,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  whileHover={{ y: -5 }}
                  className="bg-white rounded-xl p-4 text-center shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <p className="text-2xl sm:text-3xl font-display font-bold text-primary-dark mb-1">
                    <CountUp target={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="text-xs text-gray-medium">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 1, duration: 0.5 }}
            >
              <p className="text-sm text-gray-medium mb-4">تابعني على</p>
              <div className="flex gap-3">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{
                      delay: 1.1 + index * 0.1,
                      duration: 0.4,
                      ease: [0.175, 0.885, 0.32, 1.275],
                    }}
                    whileHover={{ scale: 1.2, rotate: 10 }}
                    whileTap={{ scale: 0.95 }}
                    className={`w-12 h-12 bg-white rounded-full flex items-center justify-center text-primary-dark shadow-lg transition-all duration-300 ${social.color} hover:text-white`}
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
