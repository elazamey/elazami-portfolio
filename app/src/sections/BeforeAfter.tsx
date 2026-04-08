import { useState, useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { MoveHorizontal } from 'lucide-react';

export default function BeforeAfter() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleMouseDown = () => setIsDragging(true);
  const handleMouseUp = () => setIsDragging(false);
  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) handleMove(e.clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
  };

  useEffect(() => {
    const handleGlobalMouseUp = () => setIsDragging(false);
    window.addEventListener('mouseup', handleGlobalMouseUp);
    return () => window.removeEventListener('mouseup', handleGlobalMouseUp);
  }, []);

  // Auto-demo animation
  useEffect(() => {
    if (isInView) {
      const timer = setTimeout(() => {
        const demo = setInterval(() => {
          setSliderPosition((prev) => {
            if (prev >= 70) {
              clearInterval(demo);
              return 50;
            }
            return prev + 1;
          });
        }, 20);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [isInView]);

  return (
    <section
      ref={sectionRef}
      className="py-24 lg:py-32 bg-primary-dark relative overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `repeating-linear-gradient(
              45deg,
              transparent,
              transparent 10px,
              rgba(255,255,255,0.1) 10px,
              rgba(255,255,255,0.1) 20px
            )`,
          }}
        />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <motion.h2
            initial={{ opacity: 0, textShadow: '0 0 0 transparent' }}
            animate={isInView ? { opacity: 1, textShadow: '0 0 30px rgba(0,255,255,0.3)' } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white mb-4"
          >
            شاهد الفرق بنفسك
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-lg text-gray-400"
          >
            من التصميم إلى قنوات الألوان المفصولة
          </motion.p>
        </div>

        {/* Before/After Slider */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.4, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-2xl overflow-hidden shadow-2xl"
          style={{ perspective: '1000px' }}
        >
          <div
            ref={containerRef}
            className="relative aspect-[16/10] cursor-ew-resase select-none"
            onMouseMove={handleMouseMove}
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseUp}
            onTouchMove={handleTouchMove}
            onTouchStart={handleMouseDown}
            onTouchEnd={handleMouseUp}
          >
            {/* After Image (Separated Channels) */}
            <div className="absolute inset-0">
              <img
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=750&fit=crop"
                alt="After - Color Separated"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-cmyk-cyan/20 via-cmyk-magenta/20 to-cmyk-yellow/20" />
              
              {/* Channel Labels */}
              <div className="absolute top-4 right-4 flex flex-col gap-2">
                <span className="bg-cmyk-cyan text-black text-xs font-bold px-3 py-1 rounded-full">Cyan</span>
                <span className="bg-cmyk-magenta text-white text-xs font-bold px-3 py-1 rounded-full">Magenta</span>
                <span className="bg-cmyk-yellow text-black text-xs font-bold px-3 py-1 rounded-full">Yellow</span>
                <span className="bg-black text-white text-xs font-bold px-3 py-1 rounded-full">Black</span>
              </div>
            </div>

            {/* Before Image (Original) */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
            >
              <img
                src="https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=1200&h=750&fit=crop"
                alt="Before - Original Design"
                className="w-full h-full object-cover"
              />
              
              {/* Original Label */}
              <div className="absolute top-4 left-4">
                <span className="bg-white/90 text-primary-dark text-xs font-bold px-4 py-2 rounded-full">
                  التصميم الأصلي
                </span>
              </div>
            </div>

            {/* Slider Handle */}
            <motion.div
              initial={{ scale: 0 }}
              animate={isInView ? { scale: 1 } : {}}
              transition={{ delay: 0.8, duration: 0.6, ease: [0.175, 0.885, 0.32, 1.275] }}
              className="absolute top-0 bottom-0 w-1 bg-gradient-to-b from-cmyk-cyan via-cmyk-magenta to-cmyk-yellow cursor-ew-resize"
              style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
            >
              {/* Handle Button */}
              <div
                className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-xl flex items-center justify-center transition-transform duration-200 ${
                  isDragging ? 'scale-110' : 'scale-100'
                }`}
              >
                <MoveHorizontal className="w-6 h-6 text-primary-dark" />
              </div>

              {/* Glow Effect */}
              <div
                className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full transition-opacity duration-200 ${
                  isDragging ? 'opacity-100' : 'opacity-50'
                }`}
                style={{
                  background: 'linear-gradient(135deg, rgba(0,255,255,0.3), rgba(255,0,255,0.3))',
                  filter: 'blur(10px)',
                }}
              />
            </motion.div>
          </div>
        </motion.div>

        {/* Instruction */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 1, duration: 0.4 }}
          className="text-center text-gray-500 mt-6 flex items-center justify-center gap-2"
        >
          <MoveHorizontal className="w-5 h-5" />
          <span>اسحب للمقارنة</span>
        </motion.p>
      </div>
    </section>
  );
}
