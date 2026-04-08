import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Phone, Mail, MapPin, Send, MessageCircle } from 'lucide-react';

const contactInfo = [
  {
    icon: Phone,
    label: 'الهاتف',
    value: '01126212452',
    value2: '01065217834',
    href: 'tel:01126212452',
  },
  {
    icon: Mail,
    label: 'البريد الإلكتروني',
    value: 'sayedelazameydesign@gmail.com',
    href: 'mailto:sayedelazameydesign@gmail.com',
  },
  {
    icon: MapPin,
    label: 'الموقع',
    value: 'بنها، القليوبية، مصر',
    href: '#',
  },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    alert('شكراً لتواصلك! سنتواصل معك قريباً.');
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="py-24 lg:py-32 bg-primary-dark relative overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      {/* CMYK Glow Effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-cmyk-cyan/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cmyk-magenta/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, textShadow: '0 0 0 transparent' }}
            animate={isInView ? { opacity: 1, textShadow: '0 0 40px rgba(0,255,255,0.3)' } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-white mb-4"
          >
            تواصل معي
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-lg text-gray-400"
          >
            جاهز لتحويل رؤيتك إلى واقع مطبعي
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <h3 className="text-2xl font-display font-bold text-white mb-8">
              معلومات التواصل
            </h3>

            <div className="space-y-6 mb-10">
              {contactInfo.map((item, index) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
                  whileHover={{ x: 5 }}
                  className="flex items-start gap-4 group"
                >
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center group-hover:bg-cmyk-cyan/20 transition-colors duration-300">
                    <item.icon className="w-5 h-5 text-cmyk-cyan" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 mb-1">{item.label}</p>
                    <p className="text-white font-medium">{item.value}</p>
                    {item.value2 && <p className="text-white font-medium">{item.value2}</p>}
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Quick Action Buttons */}
            <div className="flex flex-wrap gap-4">
              <motion.a
                href="https://wa.me/201126212452"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.6, duration: 0.5 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-full font-medium hover:bg-green-700 transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                <span>تواصل واتساب</span>
              </motion.a>

              <motion.a
                href="mailto:sayedelazameydesign@gmail.com"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.7, duration: 0.5 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center gap-2 bg-white/10 text-white px-6 py-3 rounded-full font-medium hover:bg-white/20 transition-colors"
              >
                <Mail className="w-5 h-5" />
                <span>إرسال بريد</span>
              </motion.a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4, duration: 0.4 }}
              >
                <label className="block text-white text-sm mb-2">الاسم</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('name')}
                  onBlur={() => setFocusedField(null)}
                  required
                  className={`w-full bg-white/10 border rounded-xl px-4 py-3 text-white placeholder-gray-400 transition-all duration-300 ${
                    focusedField === 'name'
                      ? 'border-cmyk-cyan shadow-lg shadow-cmyk-cyan/20'
                      : 'border-white/20'
                  }`}
                  placeholder="أدخل اسمك"
                />
              </motion.div>

              {/* Email & Phone */}
              <div className="grid sm:grid-cols-2 gap-4">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.48, duration: 0.4 }}
                >
                  <label className="block text-white text-sm mb-2">البريد الإلكتروني</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('email')}
                    onBlur={() => setFocusedField(null)}
                    required
                    className={`w-full bg-white/10 border rounded-xl px-4 py-3 text-white placeholder-gray-400 transition-all duration-300 ${
                      focusedField === 'email'
                        ? 'border-cmyk-cyan shadow-lg shadow-cmyk-cyan/20'
                        : 'border-white/20'
                    }`}
                    placeholder="example@email.com"
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.56, duration: 0.4 }}
                >
                  <label className="block text-white text-sm mb-2">رقم الهاتف</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('phone')}
                    onBlur={() => setFocusedField(null)}
                    className={`w-full bg-white/10 border rounded-xl px-4 py-3 text-white placeholder-gray-400 transition-all duration-300 ${
                      focusedField === 'phone'
                        ? 'border-cmyk-cyan shadow-lg shadow-cmyk-cyan/20'
                        : 'border-white/20'
                    }`}
                    placeholder="01xxxxxxxxx"
                  />
                </motion.div>
              </div>

              {/* Service Type */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.64, duration: 0.4 }}
              >
                <label className="block text-white text-sm mb-2">نوع الخدمة</label>
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('service')}
                  onBlur={() => setFocusedField(null)}
                  className={`w-full bg-white/10 border rounded-xl px-4 py-3 text-white transition-all duration-300 ${
                    focusedField === 'service'
                      ? 'border-cmyk-cyan shadow-lg shadow-cmyk-cyan/20'
                      : 'border-white/20'
                  }`}
                >
                  <option value="" className="bg-primary-dark">
                    اختر نوع الخدمة
                  </option>
                  <option value="separation" className="bg-primary-dark">
                    فصل ألوان
                  </option>
                  <option value="design" className="bg-primary-dark">
                    تصميم جرافيكي
                  </option>
                  <option value="consultation" className="bg-primary-dark">
                    استشارة طباعة
                  </option>
                  <option value="other" className="bg-primary-dark">
                    أخرى
                  </option>
                </select>
              </motion.div>

              {/* Message */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.72, duration: 0.4 }}
              >
                <label className="block text-white text-sm mb-2">الرسالة</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('message')}
                  onBlur={() => setFocusedField(null)}
                  rows={4}
                  required
                  className={`w-full bg-white/10 border rounded-xl px-4 py-3 text-white placeholder-gray-400 transition-all duration-300 resize-none ${
                    focusedField === 'message'
                      ? 'border-cmyk-cyan shadow-lg shadow-cmyk-cyan/20'
                      : 'border-white/20'
                  }`}
                  placeholder="اكتب رسالتك هنا..."
                />
              </motion.div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.8, duration: 0.5, ease: [0.175, 0.885, 0.32, 1.275] }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-gradient-to-r from-cmyk-cyan via-cmyk-magenta to-cmyk-yellow text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:shadow-xl hover:shadow-cmyk-cyan/30 transition-all duration-300"
              >
                <Send className="w-5 h-5" />
                <span>إرسال الرسالة</span>
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
