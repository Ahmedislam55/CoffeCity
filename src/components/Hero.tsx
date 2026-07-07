import { motion } from 'motion/react';
import { Coffee, Phone, MessageCircle, Clock, MapPin } from 'lucide-react';

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

export default function Hero({ onNavigate }: HeroProps) {
  // Check if we are within working hours (e.g., 9:00 AM to 11:00 PM)
  const isCurrentlyOpen = () => {
    const now = new Date();
    const hours = now.getHours();
    return hours >= 9 && hours < 23;
  };

  return (
    <section id="hero" className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-16">
      {/* Background Image with warm/dark overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/src/assets/images/coffee_roastery_hero_1783428171726.jpg"
          alt="مدينة القهوة"
          className="w-full h-full object-cover filter brightness-[0.35] contrast-[1.05]"
          referrerPolicy="no-referrer"
          onError={(e) => {
            // Fallback if image has loading issue
            (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&q=80&w=1600';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2C1810] via-[#2C1810]/40 to-[#2C1810]/70" />
      </div>

      {/* Decorative Floating Coffee Beans Icons or Elements */}
      <div className="absolute inset-0 pointer-events-none z-1 overflow-hidden">
        <div className="absolute top-[20%] left-[10%] w-3 h-3 bg-[#C28E6F]/25 rounded-full blur-xs animate-pulse" />
        <div className="absolute bottom-[30%] right-[15%] w-4 h-4 bg-[#C28E6F]/30 rounded-full blur-xs animate-bounce" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto text-[#FDFBF7] flex flex-col items-center">
        {/* Working Status Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-2 bg-[#FDFBF7] border border-[#2C1810]/20 px-5 py-2 rounded-sm mb-8 text-xs backdrop-blur-xs shadow-sm"
        >
          <span className={`w-2 h-2 rounded-full ${isCurrentlyOpen() ? 'bg-emerald-600' : 'bg-rose-600'} animate-pulse`} />
          <span className="text-[#2C1810] font-bold label-caps tracking-wider opacity-100">
            {isCurrentlyOpen() ? 'نحن نستقبل طلباتكم الآن (مفتوح)' : 'المحل مغلق حالياً - نفتح من 9 صباحاً'}
          </span>
        </motion.div>

        {/* Brand Name with display typography */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-5xl md:text-7xl font-bold mb-6 leading-tight drop-shadow-md serif-display text-white"
        >
          مرحباً بكم في <span className="text-[#C28E6F] italic font-normal">مدينة القهوة</span>
        </motion.h1>

        {/* Slogan */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-lg md:text-xl text-[#FDFBF7]/90 max-w-2xl mb-10 leading-relaxed font-sans"
        >
          حيث يجتمع حب السفر وعشق حبوب البن الفاخرة لتقدم لكم خلطات فريدة من أقدم مزارع العالم مع تحميص يدوي وصنع مخصص لشغفكم اليومي.
        </motion.p>

        {/* Quick Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="flex flex-wrap items-center justify-center gap-4 w-full"
        >
          <button
            onClick={() => onNavigate('blend-creator')}
            className="flex items-center gap-2 bg-[#FDFBF7] hover:bg-[#2C1810] text-[#2C1810] hover:text-[#FDFBF7] px-8 py-4 rounded-sm font-bold font-sans transition-all transform hover:-translate-y-0.5 cursor-pointer border-2 border-[#FDFBF7]"
          >
            <Coffee className="w-4 h-4" />
            <span className="label-caps tracking-widest text-inherit opacity-100">صمم خلطة البن الخاصة بك</span>
          </button>

          <button
            onClick={() => onNavigate('beans-explorer')}
            className="flex items-center gap-2 bg-[#2C1810]/70 hover:bg-[#2C1810] border border-[#FDFBF7]/30 text-[#FDFBF7] px-8 py-4 rounded-sm font-semibold font-sans backdrop-blur-xs transition-all transform hover:-translate-y-0.5 cursor-pointer"
          >
            <span className="label-caps tracking-widest text-inherit opacity-100">استكشف البن وأسعاره</span>
          </button>
        </motion.div>

        {/* Information Quick Cards */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 w-full max-w-3xl"
        >
          <div className="flex items-center gap-3 bg-[#FDFBF7]/10 border border-[#FDFBF7]/25 p-4 rounded-sm text-right">
            <div className="p-2.5 bg-[#FDFBF7]/10 rounded-sm text-white">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-wider text-white/70 font-semibold">مواعيد العمل</p>
              <p className="text-sm font-bold text-white font-sans mt-0.5">يومياً من 9:00 ص إلى 11:00 م</p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-[#FDFBF7]/10 border border-[#FDFBF7]/25 p-4 rounded-sm text-right">
            <div className="p-2.5 bg-[#FDFBF7]/10 rounded-sm text-white">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-wider text-white/70 font-semibold">العنوان والموقع</p>
              <p className="text-sm font-bold text-white font-sans mt-0.5">ش البطل أحمد عبدالعزيز، المهندسين</p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-[#FDFBF7]/10 border border-[#FDFBF7]/25 p-4 rounded-sm text-right">
            <div className="p-2.5 bg-[#FDFBF7]/10 rounded-sm text-white">
              <MessageCircle className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-wider text-white/70 font-semibold">خدمة التوصيل</p>
              <p className="text-sm font-bold text-white font-sans mt-0.5">اطلب مباشرة عبر الواتساب</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
