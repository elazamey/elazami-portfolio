import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Calendar, ArrowLeft, Clock, Tag } from 'lucide-react';

const articles = [
  {
    id: 1,
    title: 'سر الطباعة المثالية: كيف يوفر فصل الألوان 30% من التكاليف؟',
    excerpt:
      'في عالم طباعة السلك سكرين، هناك خيط رفيع يفصل بين العمل العادي والتحفة الفنية. هذا الخيط لا يتعلق فقط بنوع الحبر أو جودة الماكينة...',
    date: '8 أبريل 2026',
    category: 'فصل الألوان',
    readTime: '5 دقائق',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=400&fit=crop',
    featured: true,
  },
  {
    id: 2,
    title: 'دليلك الشامل لاختيار عدد الشبلونة المناسب',
    excerpt: 'تعرف على كيفية اختيار العدد الأمثل للشبلونة حسب نوع القماش والتصميم...',
    date: '5 أبريل 2026',
    category: 'نصائح تقنية',
    readTime: '4 دقائق',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
    featured: false,
  },
  {
    id: 3,
    title: 'الفرق بين Spot Colors و CMYK',
    excerpt: 'شرح مفصل للفرق بين نظامي الألوان ومتى تستخدم كل منهما...',
    date: '1 أبريل 2026',
    category: 'تعليمي',
    readTime: '6 دقائق',
    image: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=400&h=300&fit=crop',
    featured: false,
  },
  {
    id: 4,
    title: 'حل مشكلة تأثير Moiré في الطباعة',
    excerpt: 'تعرف على أسباب ظهور تأثير Moiré وكيفية تجنبه بشكل نهائي...',
    date: '28 مارس 2026',
    category: 'مشاكل وحلول',
    readTime: '3 دقائق',
    image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=400&h=300&fit=crop',
    featured: false,
  },
];

export default function Articles() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  const featuredArticle = articles.find((a) => a.featured);
  const regularArticles = articles.filter((a) => !a.featured);

  return (
    <section
      ref={sectionRef}
      id="articles"
      className="py-24 lg:py-32 bg-white relative overflow-hidden"
    >
      {/* Background Decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-b from-cmyk-cyan/5 to-transparent rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-12">
          <div>
            <motion.h2
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-primary-dark mb-4"
            >
              المقالات والدروس
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="text-lg text-gray-medium"
            >
              تعلم أسرار الطباعة معنا
            </motion.p>
          </div>

          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.4, duration: 0.5, ease: [0.175, 0.885, 0.32, 1.275] }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="mt-6 lg:mt-0 inline-flex items-center gap-2 text-primary-dark font-medium hover:text-cmyk-cyan transition-colors"
          >
            <span>عرض جميع المقالات</span>
            <ArrowLeft className="w-5 h-5" />
          </motion.button>
        </div>

        {/* Featured Article */}
        {featuredArticle && (
          <motion.div
            initial={{ opacity: 0, y: 30, clipPath: 'inset(100% 0 0 0)' }}
            animate={isInView ? { opacity: 1, y: 0, clipPath: 'inset(0% 0 0 0)' } : {}}
            transition={{ delay: 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="mb-8"
          >
            <article className="group relative bg-bg-beige rounded-3xl overflow-hidden hover:shadow-2xl transition-all duration-500">
              <div className="grid lg:grid-cols-2 gap-0">
                {/* Image */}
                <div className="relative overflow-hidden aspect-[16/10] lg:aspect-auto">
                  <motion.img
                    src={featuredArticle.image}
                    alt={featuredArticle.title}
                    className="w-full h-full object-cover transition-transform duration-700"
                    whileHover={{ scale: 1.05 }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-l from-bg-beige via-transparent to-transparent lg:bg-gradient-to-r" />
                  
                  {/* Category Badge */}
                  <div className="absolute top-6 left-6">
                    <span className="bg-cmyk-cyan text-black text-sm font-bold px-4 py-2 rounded-full flex items-center gap-2">
                      <Tag className="w-4 h-4" />
                      {featuredArticle.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-8 lg:p-12 flex flex-col justify-center">
                  <div className="flex items-center gap-4 text-sm text-gray-medium mb-4">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {featuredArticle.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {featuredArticle.readTime}
                    </span>
                  </div>

                  <h3 className="text-2xl lg:text-3xl font-display font-bold text-primary-dark mb-4 group-hover:text-cmyk-cyan transition-colors duration-300">
                    {featuredArticle.title}
                  </h3>

                  <p className="text-gray-medium leading-relaxed mb-6">
                    {featuredArticle.excerpt}
                  </p>

                  <motion.button
                    whileHover={{ x: -5 }}
                    className="inline-flex items-center gap-2 text-primary-dark font-medium"
                  >
                    <span>اقرأ المقال</span>
                    <ArrowLeft className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </motion.button>
                </div>
              </div>
            </article>
          </motion.div>
        )}

        {/* Regular Articles Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {regularArticles.map((article, index) => (
            <motion.article
              key={article.id}
              initial={{ opacity: 0, y: 60 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                delay: 0.4 + index * 0.1,
                duration: 0.6,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group bg-bg-beige rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-500"
            >
              {/* Image */}
              <div className="relative overflow-hidden aspect-[4/3]">
                <motion.img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover transition-transform duration-700"
                  whileHover={{ scale: 1.08 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                
                {/* Category Badge */}
                <div className="absolute top-4 right-4">
                  <span className="bg-white/90 backdrop-blur-sm text-primary-dark text-xs font-bold px-3 py-1.5 rounded-full">
                    {article.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center gap-3 text-xs text-gray-medium mb-3">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {article.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {article.readTime}
                  </span>
                </div>

                <h3 className="text-lg font-display font-bold text-primary-dark mb-3 group-hover:text-cmyk-cyan transition-colors duration-300 line-clamp-2">
                  {article.title}
                </h3>

                <p className="text-sm text-gray-medium leading-relaxed line-clamp-2 mb-4">
                  {article.excerpt}
                </p>

                <motion.button
                  whileHover={{ x: -3 }}
                  className="inline-flex items-center gap-1 text-sm text-primary-dark font-medium"
                >
                  <span>اقرأ المزيد</span>
                  <ArrowLeft className="w-4 h-4" />
                </motion.button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
