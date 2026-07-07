import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MENU_ITEMS } from '../data';
import { MenuItem } from '../types';
import { Coffee, Flame, IceCream, Compass, Sparkles, Plus, Check } from 'lucide-react';

interface MenuProps {
  onAddToQuote: (item: { name: string; type: string; price: number; detail: string }) => void;
}

export default function Menu({ onAddToQuote }: MenuProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | 'hot' | 'cold' | 'brewing' | 'dessert'>('all');
  const [addedItemIds, setAddedItemIds] = useState<Record<string, boolean>>({});

  const categories = [
    { key: 'all', label: 'الكل', icon: Coffee },
    { key: 'hot', label: 'مشروبات ساخنة', icon: Flame },
    { key: 'cold', label: 'مشروبات باردة', icon: IceCream },
    { key: 'brewing', label: 'قهوة مختصة تقطير', icon: Compass },
    { key: 'dessert', label: 'حلويات مرافقة', icon: Sparkles }
  ];

  const filteredItems = MENU_ITEMS.filter((item) => {
    if (activeCategory === 'all') return true;
    return item.category === activeCategory;
  });

  const handleAddItem = (item: MenuItem) => {
    onAddToQuote({
      name: item.arabicName,
      type: item.arabicCategory,
      price: item.price,
      detail: 'مشروب جاهز للتقديم الفوري'
    });

    setAddedItemIds((prev) => ({ ...prev, [item.id]: true }));
    setTimeout(() => {
      setAddedItemIds((prev) => ({ ...prev, [item.id]: false }));
    }, 1500);
  };

  return (
    <section id="menu" className="py-24 bg-[#FDFBF7] text-[#2C1810] relative border-t border-[#2C1810]/10">
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="label-caps tracking-widest text-[#C28E6F]">المنيو الخاص بنا</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4 text-[#2C1810] serif-display">قائمة المشروبات والتقديم</h2>
          <div className="h-[2px] w-20 bg-[#2C1810] mx-auto mb-4" />
          <p className="text-[#2C1810]/70 font-sans text-sm md:text-base leading-relaxed">
            استمتع بمشروبك المفضل المحضر بأيدي باريستا محترفين وشغوفين، من فنجان الإسبريسو المركز وحتى المشروبات الصيفية المنعشة.
          </p>
        </div>

        {/* Categories Tab Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => {
            const IconComponent = cat.icon;
            const isActive = activeCategory === cat.key;
            return (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key as any)}
                className={`flex items-center gap-2 px-5 py-3 rounded-sm text-sm font-semibold font-sans transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#2C1810] text-[#FDFBF7] font-bold shadow-sm'
                    : 'bg-[#2C1810]/5 hover:bg-[#2C1810]/10 text-[#2C1810]/80'
                }`}
              >
                <IconComponent className="w-4 h-4 text-[#C28E6F]" />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Menu Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="bg-white border border-[#2C1810]/10 rounded-sm p-6 hover:border-[#2C1810]/30 transition-all flex flex-col justify-between group relative shadow-xs"
              >
                {/* Popularity Badge */}
                {item.isPopular && (
                  <div className="absolute top-4 left-4 bg-[#C28E6F] text-white font-bold text-[10px] px-2.5 py-0.5 rounded-sm flex items-center gap-1 shadow-sm font-sans label-caps tracking-wider opacity-100">
                    <Sparkles className="w-3 h-3" />
                    أكثر طلباً
                  </div>
                )}

                <div>
                  <div className="flex justify-between items-start mb-3">
                    <div className="text-left">
                      {/* English sub-title */}
                      <span className="text-[10px] uppercase tracking-wider text-[#2C1810]/50 font-mono font-semibold">
                        {item.name}
                      </span>
                    </div>
                    {/* Price Tag */}
                    <div className="bg-[#2C1810]/5 px-3 py-1 rounded-sm border border-[#2C1810]/10">
                      <span className="text-[#2C1810] font-bold text-lg font-serif">{item.price}</span>
                      <span className="text-[11px] text-[#2C1810]/70 mr-1 font-serif">ج.م</span>
                    </div>
                  </div>

                  {/* Arabic name */}
                  <h4 className="text-lg font-bold font-sans text-[#2C1810] group-hover:text-[#C28E6F] transition-colors text-right mb-2">
                    {item.arabicName}
                  </h4>

                  {/* Category Pill */}
                  <div className="text-right mb-3">
                    <span className="inline-block bg-[#FDFBF7] text-[#2C1810]/80 border border-[#2C1810]/10 text-[10px] px-2.5 py-0.5 rounded-sm font-sans font-semibold">
                      {item.arabicCategory}
                    </span>
                  </div>

                  {/* Arabic Description */}
                  <p className="text-[#2C1810]/70 font-sans text-xs md:text-sm text-right leading-relaxed mb-6">
                    {item.arabicDescription}
                  </p>
                </div>

                {/* Add Button */}
                <div className="pt-4 border-t border-[#2C1810]/10 flex items-center justify-between">
                  <span className="text-[10px] text-[#2C1810]/40 font-mono">ID: {item.id}</span>
                  <button
                    onClick={() => handleAddItem(item)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-xs font-bold font-sans transition-all cursor-pointer ${
                      addedItemIds[item.id]
                        ? 'bg-emerald-600 text-white'
                        : 'bg-[#2C1810] hover:bg-[#4D3427] text-white border border-[#2C1810]'
                    }`}
                  >
                    {addedItemIds[item.id] ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        تمت الإضافة
                      </>
                    ) : (
                      <>
                        <Plus className="w-3.5 h-3.5" />
                        أضف للطلب التقديري
                      </>
                    )}
                  </button>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
