import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { COFFEE_BEANS } from '../data';
import { CoffeeBean } from '../types';
import { Sliders, HelpCircle, ArrowLeft, ArrowRight, ShoppingBag } from 'lucide-react';

interface BeansExplorerProps {
  onAddToQuote: (item: { name: string; type: string; price: number; detail: string }) => void;
}

export default function BeansExplorer({ onAddToQuote }: BeansExplorerProps) {
  const [selectedRoast, setSelectedRoast] = useState<'all' | 'light' | 'medium' | 'dark'>('all');
  const [activeBeanId, setActiveBeanId] = useState<string | null>(COFFEE_BEANS[0].id);

  // States for dynamic price calculator for each bean card
  const [cardSettings, setCardSettings] = useState<Record<string, { weight: 250 | 500 | 1000; grind: string }>>(
    COFFEE_BEANS.reduce((acc, bean) => {
      acc[bean.id] = { weight: 250, grind: 'whole' };
      return acc;
    }, {} as Record<string, { weight: 250 | 500 | 1000; grind: string }>)
  );

  const filteredBeans = COFFEE_BEANS.filter((bean) => {
    if (selectedRoast === 'all') return true;
    return bean.roastLevel === selectedRoast;
  });

  const handleWeightChange = (beanId: string, weight: 250 | 500 | 1000) => {
    setCardSettings((prev) => ({
      ...prev,
      [beanId]: { ...prev[beanId], weight }
    }));
  };

  const handleGrindChange = (beanId: string, grind: string) => {
    setCardSettings((prev) => ({
      ...prev,
      [beanId]: { ...prev[beanId], grind }
    }));
  };

  const calculatePrice = (bean: CoffeeBean, weight: 250 | 500 | 1000) => {
    if (weight === 250) return bean.pricePer250g;
    if (weight === 500) return bean.pricePer500g;
    return bean.pricePerKg;
  };

  const getGrindLabel = (grind: string) => {
    switch (grind) {
      case 'whole': return 'حبوب كاملة';
      case 'turkish': return 'طحن تركي ناعم';
      case 'espresso': return 'طحن إسبريسو ناعم';
      case 'filter': return 'طحن فلتر (V60)';
      case 'french': return 'طحن فرنسي خشن (كول كول)';
      default: return 'حبوب كاملة';
    }
  };

  const handleAddEstimate = (bean: CoffeeBean) => {
    const settings = cardSettings[bean.id];
    const price = calculatePrice(bean, settings.weight);
    const detail = `وزن ${settings.weight} جرام - طحن: ${getGrindLabel(settings.grind)}`;
    
    onAddToQuote({
      name: bean.arabicName,
      type: 'بن حبوب مختصة',
      price: price,
      detail: detail
    });
  };

  const activeBean = COFFEE_BEANS.find((b) => b.id === activeBeanId) || COFFEE_BEANS[0];

  return (
    <section id="beans-explorer" className="py-24 bg-[#FDFBF7] border-t border-[#2C1810]/10 text-[#2C1810]">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="label-caps tracking-widest text-[#C28E6F]">متحف القهوة</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4 text-[#2C1810] serif-display">حبوب البن الفاخرة والمختصة</h2>
          <div className="h-[2px] w-20 bg-[#2C1810] mx-auto mb-4" />
          <p className="text-[#2C1810]/70 font-sans text-sm md:text-base leading-relaxed">
            نستورد حبوب البن الخضراء من أفضل مزارع البن العالمية، ونقوم بتحميصها بدقة في مدينتنا لتستمتعوا بأرقى وأقوى كوب قهوة مميز.
          </p>
        </div>

        {/* Dynamic Beans Explorer Layout (Main display & Sidebar selectors) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Right sidebar: Bean Names Selector & Filter */}
          <div className="lg:col-span-4 space-y-4">
            <div className="bg-white border border-[#2C1810]/10 p-5 rounded-sm shadow-sm">
              <h3 className="text-base font-bold text-[#2C1810] mb-4 flex items-center gap-2 flex-row-reverse">
                <Sliders className="w-4 h-4 text-[#C28E6F]" />
                <span className="label-caps tracking-wider opacity-100">فلترة حسب التحميص</span>
              </h3>
              
              {/* Filter Buttons */}
              <div className="grid grid-cols-4 gap-2 mb-6">
                {[
                  { key: 'all', label: 'الكل' },
                  { key: 'light', label: 'فاتح' },
                  { key: 'medium', label: 'وسط' },
                  { key: 'dark', label: 'غامق' }
                ].map((item) => (
                  <button
                    key={item.key}
                    onClick={() => setSelectedRoast(item.key as any)}
                    className={`py-2 rounded-sm text-xs font-semibold font-sans transition-all cursor-pointer ${
                      selectedRoast === item.key
                        ? 'bg-[#2C1810] text-[#FDFBF7] font-bold shadow-sm'
                        : 'bg-[#2C1810]/5 text-[#2C1810]/80 hover:bg-[#2C1810]/10'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {/* Bean List Buttons */}
              <div className="space-y-2 max-h-[350px] overflow-y-auto pr-1">
                {filteredBeans.map((bean) => (
                  <button
                    key={bean.id}
                    onClick={() => setActiveBeanId(bean.id)}
                    className={`w-full text-right p-4 rounded-sm transition-all border flex items-center justify-between cursor-pointer ${
                      activeBeanId === bean.id
                        ? 'bg-[#2C1810]/5 border-[#2C1810] shadow-xs'
                        : 'bg-transparent border-transparent hover:bg-[#2C1810]/5 text-[#2C1810]/80'
                    }`}
                  >
                    <div>
                      <p className="font-bold font-sans text-[#2C1810] text-base">{bean.arabicName}</p>
                      <p className="text-xs text-[#C28E6F] font-semibold font-sans mt-0.5">{bean.arabicOrigin}</p>
                    </div>
                    <span className="text-xs bg-white px-2.5 py-1 rounded-sm border border-[#2C1810]/15 text-[#2C1810] font-sans font-bold">
                      {bean.pricePer250g} ج.م
                    </span>
                  </button>
                ))}
                {filteredBeans.length === 0 && (
                  <p className="text-center text-sm text-[#2C1810]/40 py-8 font-sans">لا توجد حبوب تطابق هذا التحميص حالياً.</p>
                )}
              </div>
            </div>

            {/* Quick explanation note */}
            <div className="bg-white border border-[#2C1810]/10 p-5 rounded-sm text-xs text-[#2C1810]/70 leading-relaxed font-sans space-y-2 shadow-xs">
              <p className="font-bold text-[#2C1810] flex items-center gap-1 flex-row-reverse">
                <HelpCircle className="w-3.5 h-3.5 text-[#C28E6F]" />
                <span className="label-caps tracking-wider opacity-100 text-[#2C1810]">لماذا تختلف أسعار البن؟</span>
              </p>
              <p className="text-[#2C1810]/70">تختلف الأسعار بحسب المصدر ومدى ندرة المحصول وارتفاع المزرعة. فمثلاً البن اليمني الحرازي يحصد يدوياً ويعالج بالطرق التراثية فوق الجبال، بينما يتميز البن البرازيلي Santos بوفرة انتاجه ونعومته واعتدال سعره.</p>
            </div>
          </div>

          {/* Left / Middle display: Comprehensive Detailed Interactive Card for the Active Bean */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeBean.id}
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 15 }}
                transition={{ duration: 0.3 }}
                className="bg-white border border-[#2C1810]/15 rounded-sm overflow-hidden shadow-sm grid grid-cols-1 md:grid-cols-2"
              >
                {/* Bean Photo Section with dynamic details */}
                <div className="relative h-64 md:h-full min-h-[300px]">
                  <img
                    src={activeBean.image}
                    alt={activeBean.arabicName}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent md:bg-gradient-to-r md:from-white/95 md:via-transparent" />
                  
                  {/* Origin Badge */}
                  <div className="absolute top-4 right-4 bg-[#2C1810] text-[#FDFBF7] font-bold px-3 py-1.5 rounded-sm text-xs shadow-sm font-sans label-caps tracking-wider">
                    {activeBean.arabicOrigin}
                  </div>

                  {/* Roast Level Info */}
                  <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-xs border border-[#2C1810]/20 px-3 py-1.5 rounded-sm text-xs font-sans text-[#2C1810]">
                    درجة التحميص: <span className="font-bold text-[#C28E6F]">{activeBean.arabicRoastLevel}</span>
                  </div>
                </div>

                {/* Interactive pricing and configurations */}
                <div className="p-6 md:p-8 flex flex-col justify-between text-right">
                  <div>
                    <h3 className="text-2xl font-bold serif-display text-[#2C1810] mb-1">{activeBean.arabicName}</h3>
                    <p className="text-[#C28E6F] font-sans text-xs font-bold mb-4 uppercase tracking-wider">أصل الحبوب: {activeBean.origin}</p>
                    
                    <p className="text-[#2C1810]/80 font-sans text-sm leading-relaxed mb-6">
                      {activeBean.arabicDescription}
                    </p>

                    {/* Flavour notes pills */}
                    <div className="mb-6">
                      <p className="text-xs text-[#2C1810] font-bold mb-2 label-caps tracking-wider opacity-100">الإيحاءات والنكهات الطبيعية:</p>
                      <div className="flex flex-wrap gap-2 justify-start">
                        {activeBean.arabicNotes.map((note, index) => (
                          <span
                            key={index}
                            className="bg-[#2C1810]/5 border border-[#2C1810]/15 text-[#2C1810] text-xs px-3 py-1 rounded-sm font-sans"
                          >
                            {note}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Acidity & Body Indicators */}
                    <div className="grid grid-cols-2 gap-4 mb-8 bg-[#FDFBF7] p-4 rounded-sm border border-[#2C1810]/10">
                      <div>
                        <p className="text-[10px] text-[#2C1810]/70 font-bold mb-2 uppercase tracking-wider">الحموضة (Acidity)</p>
                        <div className="flex gap-1 justify-start">
                          {[1, 2, 3, 4, 5].map((level) => (
                            <span
                              key={level}
                              className={`h-2.5 w-full rounded-sm ${
                                level <= activeBean.acidity ? 'bg-[#C28E6F]' : 'bg-[#2C1810]/10'
                              }`}
                            />
                          ))}
                        </div>
                      </div>

                      <div>
                        <p className="text-[10px] text-[#2C1810]/70 font-bold mb-2 uppercase tracking-wider">القوام (Body)</p>
                        <div className="flex gap-1 justify-start">
                          {[1, 2, 3, 4, 5].map((level) => (
                            <span
                              key={level}
                              className={`h-2.5 w-full rounded-sm ${
                                level <= activeBean.body ? 'bg-[#2C1810]' : 'bg-[#2C1810]/10'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Interactive Weight Selection */}
                    <div className="mb-4">
                      <p className="text-xs text-[#2C1810] font-bold mb-2 label-caps tracking-wider opacity-100">اختر الوزن المطلـوب:</p>
                      <div className="grid grid-cols-3 gap-2">
                        {[
                          { val: 250, lbl: 'ربع كيلو (٢٥٠ جم)' },
                          { val: 500, lbl: 'نصف كيلو (٥٠٠ جم)' },
                          { val: 1000, lbl: 'كيلو كامل (١٠٠٠ جم)' }
                        ].map((w) => (
                          <button
                            key={w.val}
                            onClick={() => handleWeightChange(activeBean.id, w.val as any)}
                            className={`py-2 rounded-sm text-xs font-semibold font-sans transition-all border cursor-pointer ${
                              cardSettings[activeBean.id]?.weight === w.val
                                ? 'bg-[#2C1810] text-[#FDFBF7] border-[#2C1810]'
                                : 'bg-white border-[#2C1810]/15 text-[#2C1810]/70 hover:border-[#2C1810]/40'
                            }`}
                          >
                            {w.lbl}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Interactive Grinding Selection */}
                    <div className="mb-6">
                      <p className="text-xs text-[#2C1810] font-bold mb-2 label-caps tracking-wider opacity-100">اختر نوع الطحن:</p>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                        {[
                          { val: 'whole', lbl: 'حبوب كاملة' },
                          { val: 'turkish', lbl: 'تركي ناعم جداً' },
                          { val: 'espresso', lbl: 'طحن إسبريسو' },
                          { val: 'filter', lbl: 'فلتر V60 / كيمكس' },
                          { val: 'french', lbl: 'مكبس فرنسي خشن' }
                        ].map((g) => (
                          <button
                            key={g.val}
                            onClick={() => handleGrindChange(activeBean.id, g.val)}
                            className={`py-2 px-1 rounded-sm text-xs font-sans transition-all border cursor-pointer text-center ${
                              cardSettings[activeBean.id]?.grind === g.val
                                ? 'bg-[#2C1810] text-[#FDFBF7] border-[#2C1810]'
                                : 'bg-white border-[#2C1810]/15 text-[#2C1810]/70 hover:border-[#2C1810]/40'
                            }`}
                          >
                            {g.lbl}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Pricing Footer of the Card */}
                  <div className="pt-4 border-t border-[#2C1810]/10 flex items-center justify-between">
                    <div>
                      <p className="text-[10px] text-[#2C1810]/60 font-bold uppercase tracking-wider">السعر الإجمالي</p>
                      <div className="flex items-baseline gap-1 mt-1 font-serif">
                        <span className="text-3xl font-bold text-[#2C1810]">
                          {calculatePrice(activeBean, cardSettings[activeBean.id]?.weight || 250)}
                        </span>
                        <span className="text-sm font-semibold text-[#2C1810]/80">جنيه مصري</span>
                      </div>
                    </div>

                    <button
                      onClick={() => handleAddEstimate(activeBean)}
                      className="flex items-center gap-2 bg-[#2C1810] hover:bg-[#4D3427] text-[#FDFBF7] font-bold px-5 py-3 rounded-sm transition-all font-sans cursor-pointer shadow-sm"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      <span className="label-caps tracking-wider text-[#FDFBF7] opacity-100">إضافة للطلب</span>
                    </button>
                  </div>

                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
