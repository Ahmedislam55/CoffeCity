import { Coffee, Phone, MessageSquare, MapPin, Clock, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="footer" className="bg-[#2C1810] text-[#FDFBF7] border-t border-[#2C1810] pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12 items-start text-right">
          
          {/* Col 1: Brand details */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-2 justify-start flex-row-reverse">
              <div className="p-2 bg-[#C28E6F] rounded-sm text-[#2C1810]">
                <Coffee className="w-5 h-5" />
              </div>
              <span className="text-xl font-bold text-[#FDFBF7] tracking-wide serif-display">مدينة القهوة</span>
            </div>
            <p className="text-sm text-[#FDFBF7]/70 leading-relaxed font-sans">
              مطحنة ومحمصة رائدة في تقديم البن الفاخر وحبوب القهوة المختصة لجميع الأذواق. نحمص البن بحب وشغف يومياً لنوفر لعملائنا الكوب المثالي.
            </p>
            <div className="pt-2 text-[10px] text-[#FDFBF7]/40 font-mono">
              محمصة معتمدة © ٢٠٢٦ مدينة القهوة. جميع الحقوق محفوظة.
            </div>
          </div>

          {/* Col 2: Quick navigation */}
          <div className="md:col-span-3">
            <h4 className="text-sm font-bold text-[#C28E6F] mb-4 border-r-2 border-[#C28E6F] pr-3 label-caps tracking-wider opacity-100">روابط سريعة</h4>
            <ul className="space-y-2.5 font-sans text-sm text-[#FDFBF7]/80">
              <li><a href="#hero" className="hover:text-[#C28E6F] transition-colors">الرئيسية</a></li>
              <li><a href="#beans-explorer" className="hover:text-[#C28E6F] transition-colors">حبوب البن الفاخرة</a></li>
              <li><a href="#menu" className="hover:text-[#C28E6F] transition-colors">منيو المشروبات</a></li>
              <li><a href="#blend-creator" className="hover:text-[#C28E6F] transition-colors">مبتكر خلطة البن الخاص</a></li>
              <li><a href="#reviews" className="hover:text-[#C28E6F] transition-colors font-sans">آراء العملاء</a></li>
            </ul>
          </div>

          {/* Col 3: Contact info */}
          <div className="md:col-span-5 space-y-4">
            <h4 className="text-sm font-bold text-[#C28E6F] mb-4 border-r-2 border-[#C28E6F] pr-3 label-caps tracking-wider opacity-100">معلومات التواصل وموقعنا</h4>
            <div className="space-y-3 font-sans text-sm text-[#FDFBF7]/80">
              
              <div className="flex gap-3 justify-start items-center flex-row-reverse">
                <div className="p-1.5 bg-white/10 text-[#C28E6F] rounded-sm">
                  <MapPin className="w-4 h-4" />
                </div>
                <div className="text-right">
                  <p className="font-semibold text-white">العنوان الفرع الرئيسي:</p>
                  <p className="text-xs text-[#FDFBF7]/60 mt-0.5">شارع البطل أحمد عبد العزيز، المهندسين، الجيزة، مصر</p>
                </div>
              </div>

              <div className="flex gap-3 justify-start items-center flex-row-reverse">
                <div className="p-1.5 bg-white/10 text-[#C28E6F] rounded-sm">
                  <Phone className="w-4 h-4" />
                </div>
                <div className="text-right">
                  <p className="font-semibold text-white">رقم الهاتف للطلبات والـ Delivery:</p>
                  <a href="tel:0233456789" className="text-[#C28E6F] hover:underline font-mono block mt-0.5">0233456789 / 01012345678</a>
                </div>
              </div>

              <div className="flex gap-3 justify-start items-center flex-row-reverse">
                <div className="p-1.5 bg-white/10 text-emerald-400 rounded-sm">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <div className="text-right">
                  <p className="font-semibold text-white">طلب مباشر عبر الواتساب:</p>
                  <a
                    href="https://wa.me/201012345678"
                    target="_blank"
                    rel="noreferrer"
                    className="text-emerald-400 hover:underline font-mono block mt-0.5"
                  >
                    +20 101 234 5678
                  </a>
                </div>
              </div>

              <div className="flex gap-3 justify-start items-center flex-row-reverse">
                <div className="p-1.5 bg-white/10 text-[#C28E6F] rounded-sm">
                  <Clock className="w-4 h-4" />
                </div>
                <div className="text-right">
                  <p className="font-semibold text-white">أوقات التحميص والبيع:</p>
                  <p className="text-xs text-[#FDFBF7]/60 mt-0.5">يومياً طوال أيام الأسبوع من الساعة 9:00 صباحاً وحتى 11:00 مساءً</p>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Dynamic map-like visual placeholder */}
        <div className="w-full h-48 bg-[#22120B] rounded-sm border border-white/5 overflow-hidden relative mb-8">
          {/* Abstract map representation or high-quality map graphic */}
          <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#C28E6F_1px,transparent_1px)] [background-size:16px_16px]" />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
            <MapPin className="w-8 h-8 text-[#C28E6F] mb-2 animate-bounce" />
            <p className="font-bold text-white font-sans text-sm md:text-base">تفضل بزيارتنا في صالة عرض ومحمصة مدينة القهوة</p>
            <p className="text-xs text-[#FDFBF7]/70 font-sans mt-1">المهندسين - بالقرب من ميت غمر وميدان مصطفى محمود</p>
            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-block bg-[#2C1810] hover:bg-[#C28E6F] hover:text-[#2C1810] text-[#FDFBF7] border border-white/10 text-xs font-bold px-4 py-2 rounded-sm transition-all cursor-pointer font-sans"
            >
              افتح موقعنا على خرائط جوجل
            </a>
          </div>
        </div>

        {/* Dedication credit */}
        <div className="border-t border-white/5 pt-8 text-center">
          <p className="text-xs text-[#FDFBF7]/30 flex items-center justify-center gap-1 font-sans">
            صُنع بحب <Heart className="w-3 h-3 text-rose-500 fill-rose-500" /> لعشاق القهوة الأصيلة في مصر والعالم العربي.
          </p>
        </div>

      </div>
    </footer>
  );
}
