import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'أحمد محمد',
    company: 'براند ملابس رياضية',
    role: 'مدير التسويق',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    text: 'عمل سيد احترافي جداً! فصل الألوان كان مثالياً وساعدنا نوفر 35% من تكاليف الطباعة. التواصل سريع والتسليم في الموعد.',
    rating: 5,
    featured: true,
  },
  {
    id: 2,
    name: 'فاطمة علي',
    company: 'استوديو تصميم',
    role: 'مالكة الاستوديو',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    text: 'أفضل متخصص فصل ألوان عملت معه. الدقة والاحترافية في كل تفصيلة. أنصح به بشدة لأي شخص يريد جودة عالية.',
    rating: 5,
    featured: true,
  },
  {
    id: 3,
    name: 'محمود حسن',
    company: 'مطبعة سلك سكرين',
    role: 'مدير الإنتاج',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    text: 'تعاملنا مع سيد لأكثر من سنتين. الجودة ثابتة والأسعار منافسة. يفهم احتياجات المطبعة بشكل عميق.',
    rating: 5,
    featured: false,
  },
  {
    id: 4,
    name: 'ليلى محمود',
    company: 'متجر ملابس أون لاين',
    role: 'مالكة المتجر',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    text: 'أول مرة أتعامل مع متخصص فصل ألوان احترافي. النتيجة كانت أفضل من توقعاتي. سأستمر في التعامل معه.',
    rating: 5,
    featured: false,
  },
  {
    id: 5,
    name: 'عمر أحمد',
    company: 'وكالة إعلانات',
    role: 'مدير الإنتاج',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    text: 'الخدمة ممتازة والسعر معقول. يقدم استشارات قيمة تساعد في تحسين الجودة. شكراً على الاحترافية.',
    rating: 5,
    featured: false,
  },
];

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  const featuredTestimonials = testimonials.filter((t) => t.featured);
  const regularTestimonials = testimonials.filter((t) => !t.featured);

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="py-24 lg:py-32 bg-white relative overflow-hidden"
    >
      {/* Background Decoration */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-cmyk-magenta/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-cmyk-cyan/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-primary-dark mb-4"
          >
            آراء عملائنا
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-lg text-gray-medium"
          >
            ماذا يقول عملاؤنا عن خدماتنا؟
          </motion.p>
        </div>

        {/* Featured Testimonials */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {featuredTestimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + index * 0.1, duration: 0.6 }}
              className="group relative bg-gradient-to-br from-bg-beige to-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100"
            >
              {/* Quote Icon */}
              <div className="absolute top-6 right-6 text-cmyk-cyan/20">
                <Quote className="w-12 h-12" />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{
                      delay: 0.3 + index * 0.1 + i * 0.05,
                      duration: 0.4,
                    }}
                  >
                    <Star className="w-5 h-5 fill-cmyk-yellow text-cmyk-yellow" />
                  </motion.div>
                ))}
              </div>

              {/* Text */}
              <p className="text-gray-dark leading-relaxed mb-6 relative z-10">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4 pt-6 border-t border-gray-200">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-display font-bold text-primary-dark">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-gray-medium">{testimonial.role}</p>
                  <p className="text-xs text-cmyk-cyan font-medium">
                    {testimonial.company}
                  </p>
                </div>
              </div>

              {/* Hover Effect */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-cmyk-cyan/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            </motion.div>
          ))}
        </div>

        {/* Regular Testimonials Carousel */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {regularTestimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 + index * 0.1, duration: 0.6 }}
              className="bg-bg-beige rounded-2xl p-6 hover:shadow-lg transition-all duration-500"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-cmyk-yellow text-cmyk-yellow"
                  />
                ))}
              </div>

              {/* Text */}
              <p className="text-sm text-gray-dark leading-relaxed mb-4 line-clamp-3">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-display font-bold text-primary-dark text-sm truncate">
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-gray-medium truncate">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
