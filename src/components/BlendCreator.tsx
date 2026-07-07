import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Sliders, Coffee, Sparkles, Check, FileText, RefreshCw, Printer } from 'lucide-react';

interface BlendCreatorProps {
  onAddToQuote: (item: { name: string; type: string; price: number; detail: string }) => void;
}

export default function BlendCreator({ onAddToQuote }: BlendCreatorProps) {
  // Ratios (Total must sum to 100%)
  const [brazilian, setBrazilian] = useState<number>(50);
  const [colombian, setColombian] = useState<number>(30);
  const [ethiopian, setEthiopian] = useState<number>(20);
  const [yemeni, setYemeni] = useState<number>(0);

  const [roastLevel, setRoastLevel] = useState<string>('medium');
  const [spices, setSpices] = useState<string>('plain'); // plain, light, medium, heavy
  const [weight, setWeight] = useState<number>(250); // 125, 250, 500, 1000
  const [grind, setGrind] = useState<string>('turkish'); // turkish, espresso, filter, whole

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [blendCode, setBlendCode] = useState('');

  // Normalize ratios so they sum to 100% when one slider changes
  const handleRatioChange = (bean: 'brazilian' | 'colombian' | 'ethiopian' | 'yemeni', value: number) => {
    const previousValues = { brazilian, colombian, ethiopian, yemeni };
    const diff = value - previousValues[bean];
    
    // Remaining sliders
    const otherBeans = (['brazilian', 'colombian', 'ethiopian', 'yemeni'] as const).filter(b => b !== bean);
    const sumOthers = otherBeans.reduce((sum, b) => sum + previousValues[b], 0);

    let updated = { ...previousValues, [bean]: value };

    if (sumOthers > 0) {
      // Scale other sliders proportionally to accommodate the difference
      otherBeans.forEach((b) => {
        const share = previousValues[b] / sumOthers;
        updated[b] = Math.max(0, Math.round(previousValues[b] - diff * share));
      });
    } else {
      // If others are zero, distribute evenly
      otherBeans.forEach((b) => {
        updated[b] = Math.max(0, Math.round((100 - value) / 3));
      });
    }

    // Force exact 100 sum by correcting any rounding errors on the first available non-modified bean
    const currentSum = updated.brazilian + updated.colombian + updated.ethiopian + updated.yemeni;
    const error = 100 - currentSum;
    if (error !== 0) {
      const adjustmentBean = otherBeans.find(b => updated[b] + error >= 0);
      if (adjustmentBean) {
        updated[adjustmentBean] += error;
      }
    }

    setBrazilian(updated.brazilian);
    setColombian(updated.colombian);
    setEthiopian(updated.ethiopian);
    setYemeni(updated.yemeni);
  };

  const handleReset = () => {
    setBrazilian(50);
    setColombian(30);
    setEthiopian(20);
    setYemeni(0);
    setRoastLevel('medium');
    setSpices('plain');
    setWeight(250);
    setGrind('turkish');
  };

  // Base prices per kg for each bean
  const beanPricesPerKg: Record<string, number> = {
    brazilian: 520,
    colombian: 700,
    ethiopian: 880,
    yemeni: 1300
  };

  // Extra spices fee per kg
  const spicePricesPerKg: Record<string, number> = {
    plain: 0,
    light: 120, // Cardamom plain
    medium: 200, // Cardamom and clove
    heavy: 340 // Royal mix (Mastic, nutmeg, heavy cardamom)
  };

  // Calculate price dynamically
  const getBlendPrice = () => {
    const avgBeanPricePerKg = 
      (brazilian / 100) * beanPricesPerKg.brazilian +
      (colombian / 100) * beanPricesPerKg.colombian +
      (ethiopian / 100) * beanPricesPerKg.ethiopian +
      (yemeni / 100) * beanPricesPerKg.yemeni;

    const totalPricePerKg = avgBeanPricePerKg + spicePricesPerKg[spices];
    
    // Scale by weight
    let finalPrice = totalPricePerKg * (weight / 1000);
    
    // Slight premium for small weights (packaging)
    if (weight === 125) finalPrice += 15;
    if (weight === 250) finalPrice += 10;

    return Math.round(finalPrice);
  };

  // Generate a random unique code for the recipe to give it a cool premium "formula" feel
  useEffect(() => {
    const code = `MC-${roastLevel.substring(0, 1).toUpperCase()}${spices.substring(0, 1).toUpperCase()}-${brazilian}-${colombian}-${ethiopian}-${yemeni}`;
    setBlendCode(code);
  }, [brazilian, colombian, ethiopian, yemeni, roastLevel, spices]);

  // Describe the flavor profile dynamically
  const getFlavorProfile = () => {
    const isHeavy = (brazilian + yemeni) > 55;
    const isAcidic = ethiopian > 35;
    const isBalanced = colombian > 40;
    
    let description = "توليفة مميزة ";
    if (isHeavy) description += "ذات قوام ثقيل ومكثف، ";
    else if (isAcidic) description += "ذات طابع منعش وحموضة فاكهية واضحة، ";
    else if (isBalanced) description += "متوازنة للغاية وذات حلاوة كراميل دافئة، ";
    else description += "معتدلة القوام ومناسبة للاستخدام اليومي، ";

    if (spices === 'plain') {
      description += "خالية من الإضافات والبهارات لتبرز نكهات البن الطبيعية الصافية.";
    } else if (spices === 'light') {
      description += "مع لمسة خفيفة وعطرة من الهيل (الحبهان) المحبب.";
    } else if (spices === 'medium') {
      description += "محوجة بخلطة وسط من الهيل والقرنفل تعطي طعماً شرقياً متزناً.";
    } else {
      description += "محوجة بخلطة ملوكية فاخرة وغنية (هيل ثقيل، جوزة الطيب، مستكة يونانية، وقرنفل) لتجربة ملكية مهيبة.";
    }

    return description;
  };

  const handleAddToOrder = () => {
    setIsSubmitting(true);
    
    const roastLabel = 
      roastLevel === 'light' ? 'فاتح' : 
      roastLevel === 'medium' ? 'وسط' : 
      roastLevel === 'dark' ? 'غامق' : 'مزيج فاتح/غامق';

    const spiceLabel = 
      spices === 'plain' ? 'سادة سادة' : 
      spices === 'light' ? 'محوج خفيف' : 
      spices === 'medium' ? 'محوج وسط' : 'محوج ملوكي ثقيل';

    const grindLabel = 
      grind === 'turkish' ? 'تركي ناعم' : 
      grind === 'espresso' ? 'إسبريسو' : 
      grind === 'filter' ? 'فلتر V60' : 'حبوب كاملة';

    const detail = `خلطة خاصة (${blendCode}) - وزن ${weight}جم - تحميص: ${roastLabel} - التحويجة: ${spiceLabel} - الطحن: ${grindLabel}`;

    onAddToQuote({
      name: `توليفة بن مخصصة: ${blendCode}`,
      type: 'توليفة مخصصة',
      price: getBlendPrice(),
      detail: detail
    });

    setTimeout(() => {
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <section id="blend-creator" className="py-24 bg-[#FDFBF7] text-[#2C1810] relative overflow-hidden border-t border-[#2C1810]/10">
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="label-caps tracking-widest text-[#C28E6F]">مبتكر خلطة البن</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4 text-[#2C1810] serif-display">صمّم خلطتك وتعرف على سعرها فوراً</h2>
          <div className="h-[2px] w-20 bg-[#2C1810] mx-auto mb-4" />
          <p className="text-[#2C1810]/70 font-sans text-sm md:text-base leading-relaxed">
            اخلط حبوب البن المفضلة لديك بنسب مخصصة، واختر درجة التحميص والتحويجة والتوابل، وسيقوم النظام بحساب السعر الإجمالي وتحليل النكهة المتوقعة لخلطتك المبتكرة.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Right Column: Customizers and inputs */}
          <div className="lg:col-span-7 bg-white border border-[#2C1810]/10 rounded-sm p-6 md:p-8 space-y-8 text-right shadow-sm">
            
            {/* Step 1: Ratio Sliders */}
            <div>
              <div className="flex items-center justify-between mb-4 flex-row-reverse">
                <h3 className="text-base font-bold text-[#2C1810] flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-[#C28E6F]" />
                  <span className="label-caps tracking-wider opacity-100">١. حدد نسب حبوب البن في خلطتك</span>
                </h3>
                <span className="text-xs bg-[#2C1810]/5 border border-[#2C1810]/10 text-[#2C1810] px-3 py-1 rounded-sm font-sans font-bold">
                  المجموع: {brazilian + colombian + ethiopian + yemeni}%
                </span>
              </div>

              <div className="space-y-5 bg-[#FDFBF7] p-5 rounded-sm border border-[#2C1810]/10">
                {/* Brazilian */}
                <div>
                  <div className="flex justify-between items-center text-xs mb-1.5 flex-row-reverse">
                    <span className="font-bold font-sans text-[#2C1810]">بن برازيلي سانتوس (قوام ومكسرات)</span>
                    <span className="font-mono text-[#C28E6F] font-bold">{brazilian}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={brazilian}
                    onChange={(e) => handleRatioChange('brazilian', parseInt(e.target.value))}
                    className="w-full accent-[#C28E6F] bg-[#2C1810]/10 h-1.5 rounded-sm appearance-none cursor-pointer"
                  />
                </div>

                {/* Colombian */}
                <div>
                  <div className="flex justify-between items-center text-xs mb-1.5 flex-row-reverse">
                    <span className="font-bold font-sans text-[#2C1810]">بن كولومبي سوبريمو (توازن وحلاوة)</span>
                    <span className="font-mono text-[#C28E6F] font-bold">{colombian}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={colombian}
                    onChange={(e) => handleRatioChange('colombian', parseInt(e.target.value))}
                    className="w-full accent-[#C28E6F] bg-[#2C1810]/10 h-1.5 rounded-sm appearance-none cursor-pointer"
                  />
                </div>

                {/* Ethiopian */}
                <div>
                  <div className="flex justify-between items-center text-xs mb-1.5 flex-row-reverse">
                    <span className="font-bold font-sans text-[#2C1810]">بن إثيوبي ييرغاشيف (رائحة زهور وحموضة فاكهية)</span>
                    <span className="font-mono text-[#C28E6F] font-bold">{ethiopian}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={ethiopian}
                    onChange={(e) => handleRatioChange('ethiopian', parseInt(e.target.value))}
                    className="w-full accent-[#C28E6F] bg-[#2C1810]/10 h-1.5 rounded-sm appearance-none cursor-pointer"
                  />
                </div>

                {/* Yemeni */}
                <div>
                  <div className="flex justify-between items-center text-xs mb-1.5 flex-row-reverse">
                    <span className="font-bold font-sans text-[#2C1810]">بن يمني حرازي فاخر (نكهة معقدة وشوكولاتة)</span>
                    <span className="font-mono text-[#C28E6F] font-bold">{yemeni}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={yemeni}
                    onChange={(e) => handleRatioChange('yemeni', parseInt(e.target.value))}
                    className="w-full accent-[#C28E6F] bg-[#2C1810]/10 h-1.5 rounded-sm appearance-none cursor-pointer"
                  />
                </div>
              </div>
            </div>

            {/* Step 2: Roast Level */}
            <div>
              <h3 className="text-base font-bold text-[#2C1810] mb-3 flex items-center gap-2 justify-start flex-row-reverse">
                <Coffee className="w-4 h-4 text-[#C28E6F]" />
                <span className="label-caps tracking-wider opacity-100">٢. درجة تحميص الخلطة</span>
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
                {[
                  { key: 'light', title: 'فاتح', desc: 'حموضة مرتفعة ورائحة قوية' },
                  { key: 'medium', title: 'وسط', desc: 'متوازن كلاسيكي ونكهة غنية' },
                  { key: 'dark', title: 'غامق', desc: 'مرارة كلاسيكية وقوام سميك' },
                  { key: 'mix', title: 'توليفة (فاتح + غامق)', desc: 'مزيج مميز مشهور في مصر' }
                ].map((r) => (
                  <button
                    key={r.key}
                    onClick={() => setRoastLevel(r.key)}
                    className={`p-3 rounded-sm text-right transition-all border cursor-pointer ${
                      roastLevel === r.key
                        ? 'bg-[#2C1810] text-[#FDFBF7] border-[#2C1810] shadow-xs'
                        : 'bg-[#2C1810]/5 border-transparent text-[#2C1810]/80 hover:bg-[#2C1810]/10'
                    }`}
                  >
                    <p className="font-bold text-sm font-sans mb-1">{r.title}</p>
                    <p className="text-[10px] opacity-80 leading-relaxed font-sans">{r.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Spice Cardamom Mix */}
            <div>
              <h3 className="text-base font-bold text-[#2C1810] mb-3 flex items-center gap-2 justify-start flex-row-reverse">
                <Sparkles className="w-4 h-4 text-[#C28E6F]" />
                <span className="label-caps tracking-wider opacity-100">٣. التحويجة والبهارات الشرقية</span>
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
                {[
                  { key: 'plain', title: 'سادة بالكامل', desc: 'بن خالص بدون أي بهارات' },
                  { key: 'light', title: 'محوج خفيف', desc: 'لمسة هيل هادئة' },
                  { key: 'medium', title: 'محوج وسط', desc: 'هيل وقرنفل متزن' },
                  { key: 'heavy', title: 'محوج ملوكي ثقيل', desc: 'هيل كثيف ومستكة وجوزة الطيب' }
                ].map((s) => (
                  <button
                    key={s.key}
                    onClick={() => setSpices(s.key)}
                    className={`p-3 rounded-sm text-right transition-all border cursor-pointer ${
                      spices === s.key
                        ? 'bg-[#2C1810] text-[#FDFBF7] border-[#2C1810] shadow-xs'
                        : 'bg-[#2C1810]/5 border-transparent text-[#2C1810]/80 hover:bg-[#2C1810]/10'
                    }`}
                  >
                    <p className="font-bold text-sm font-sans mb-1">{s.title}</p>
                    <p className="text-[10px] opacity-80 leading-relaxed font-sans">{s.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 4 & 5: Weight and Grind */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Weight */}
              <div>
                <h4 className="text-xs font-bold text-[#2C1810] mb-2 label-caps tracking-wider opacity-100">٤. الوزن المطلوب</h4>
                <div className="grid grid-cols-4 gap-2">
                  {[
                    { val: 125, lbl: '١٢٥ جم' },
                    { val: 250, lbl: '٢٥٠ جم' },
                    { val: 500, lbl: '٥٠٠ جم' },
                    { val: 1000, lbl: '١ كيلو' }
                  ].map((w) => (
                    <button
                      key={w.val}
                      onClick={() => setWeight(w.val)}
                      className={`py-2 rounded-sm text-xs font-semibold font-sans border transition-all cursor-pointer ${
                        weight === w.val
                          ? 'bg-[#2C1810] text-[#FDFBF7] border-[#2C1810]'
                          : 'bg-white border-[#2C1810]/15 text-[#2C1810]/70 hover:border-[#2C1810]/40'
                      }`}
                    >
                      {w.lbl}
                    </button>
                  ))}
                </div>
              </div>

              {/* Grind */}
              <div>
                <h4 className="text-xs font-bold text-[#2C1810] mb-2 label-caps tracking-wider opacity-100">٥. طحن التوليفة</h4>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { val: 'turkish', lbl: 'طحن تركي ناعم جداً' },
                    { val: 'espresso', lbl: 'طحن إسبريسو' },
                    { val: 'filter', lbl: 'فلتر / V60' },
                    { val: 'whole', lbl: 'حبوب كاملة دون طحن' }
                  ].map((g) => (
                    <button
                      key={g.val}
                      onClick={() => setGrind(g.val)}
                      className={`py-2 rounded-sm text-xs font-semibold font-sans border transition-all cursor-pointer ${
                        grind === g.val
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

          </div>

          {/* Left Column: Result Receipt Card & Flavor Profile Summary */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#2C1810]/15 rounded-sm p-6 md:p-8 relative overflow-hidden flex flex-col justify-between h-full min-h-[500px] shadow-sm">
              {/* Receipt Background Lines Decor */}
              <div className="absolute top-0 inset-x-0 h-[3px] bg-[#2C1810]" />
              
              <div className="text-right">
                {/* Recipe Card Header */}
                <div className="flex justify-between items-start mb-6 border-b border-[#2C1810]/10 pb-4 flex-row-reverse">
                  <div>
                    <h4 className="text-base font-bold text-[#2C1810] serif-display">بطاقة تركيبة التوليفة الفنية</h4>
                    <p className="text-xs text-[#2C1810]/70 font-sans mt-0.5 font-semibold">مدينة القهوة - روعة الاختيار والابتكار</p>
                  </div>
                  <div className="bg-[#2C1810]/5 px-3 py-1 rounded-sm border border-[#2C1810]/10 font-mono text-[10px] text-[#2C1810] font-bold">
                    CODE: {blendCode}
                  </div>
                </div>

                {/* Bean breakdown visualization bar */}
                <div className="space-y-4 mb-6">
                  <p className="text-xs text-[#2C1810] font-sans font-bold">توزيع نسب البن في الخلطة الخاصة:</p>
                  <div className="h-4 w-full rounded-sm overflow-hidden flex flex-row-reverse border border-[#2C1810]/10 bg-[#FDFBF7]">
                    {brazilian > 0 && (
                      <div
                        style={{ width: `${brazilian}%` }}
                        className="bg-[#8C6D58] h-full transition-all duration-300"
                        title="بن برازيلي"
                      />
                    )}
                    {colombian > 0 && (
                      <div
                        style={{ width: `${colombian}%` }}
                        className="bg-[#BF9B85] h-full transition-all duration-300"
                        title="بن كولومبي"
                      />
                    )}
                    {ethiopian > 0 && (
                      <div
                        style={{ width: `${ethiopian}%` }}
                        className="bg-[#D2B48C] h-full transition-all duration-300"
                        title="بن إثيوبي"
                      />
                    )}
                    {yemeni > 0 && (
                      <div
                        style={{ width: `${yemeni}%` }}
                        className="bg-[#2C1810] h-full transition-all duration-300"
                        title="بن يمني"
                      />
                    )}
                  </div>
                  
                  {/* Legend */}
                  <div className="grid grid-cols-2 gap-2 text-xs font-sans text-[#2C1810]/80">
                    <div className="flex items-center gap-1.5 justify-end">
                      <span>البرازيلي ({brazilian}%)</span>
                      <span className="w-2.5 h-2.5 rounded-sm bg-[#8C6D58]" />
                    </div>
                    <div className="flex items-center gap-1.5 justify-end">
                      <span>الكولومبي ({colombian}%)</span>
                      <span className="w-2.5 h-2.5 rounded-sm bg-[#BF9B85]" />
                    </div>
                    <div className="flex items-center gap-1.5 justify-end">
                      <span>الإثيوبي ({ethiopian}%)</span>
                      <span className="w-2.5 h-2.5 rounded-sm bg-[#D2B48C]" />
                    </div>
                    <div className="flex items-center gap-1.5 justify-end">
                      <span>اليمني ({yemeni}%)</span>
                      <span className="w-2.5 h-2.5 rounded-sm bg-[#2C1810]" />
                    </div>
                  </div>
                </div>

                {/* Recipe spec details */}
                <div className="space-y-3 bg-[#FDFBF7] p-4 rounded-sm border border-[#2C1810]/10 text-xs text-[#2C1810] font-sans font-medium">
                  <div className="flex justify-between flex-row-reverse">
                    <span className="text-[#2C1810]/70 font-bold">درجة التحميص:</span>
                    <span className="font-extrabold text-[#2C1810]">
                      {roastLevel === 'light' ? 'تحميص فاتح' :
                       roastLevel === 'medium' ? 'تحميص وسط' :
                       roastLevel === 'dark' ? 'تحميص غامق' : 'مزيج (فاتح / غامق)'}
                    </span>
                  </div>
                  <div className="flex justify-between flex-row-reverse">
                    <span className="text-[#2C1810]/70 font-bold">درجة التحويجة:</span>
                    <span className="font-extrabold text-[#2C1810]">
                      {spices === 'plain' ? 'بن سادة تماماً' :
                       spices === 'light' ? 'محوج خفيف' :
                       spices === 'medium' ? 'محوج وسط' : 'محوج ملوكي فاخر'}
                    </span>
                  </div>
                  <div className="flex justify-between flex-row-reverse">
                    <span className="text-[#2C1810]/70 font-bold">الوزن المطلـوب:</span>
                    <span className="font-extrabold text-[#2C1810]">{weight === 1000 ? '١ كيلو جرام (١٠٠٠ جم)' : `${weight} جرام`}</span>
                  </div>
                  <div className="flex justify-between flex-row-reverse">
                    <span className="text-[#2C1810]/70 font-bold">طريقة الطحن:</span>
                    <span className="font-extrabold text-[#2C1810]">
                      {grind === 'turkish' ? 'طحن تركي ناعم (للكنكة)' :
                       grind === 'espresso' ? 'طحن إسبريسو' :
                       grind === 'filter' ? 'طحن خشن للفلتر والتقطير' : 'حبوب كاملة'}
                    </span>
                  </div>
                </div>

                {/* Flavor analysis text */}
                <div className="mt-5 border-t border-[#2C1810]/10 pt-4">
                  <p className="text-xs text-[#C28E6F] font-sans font-bold mb-1.5 label-caps tracking-wider opacity-100">الإيحاء والنكهة المتوقعة للخلطة:</p>
                  <p className="text-xs bg-[#FDFBF7] p-3 rounded-sm text-[#2C1810]/80 font-sans leading-relaxed text-right border border-[#2C1810]/10">
                    {getFlavorProfile()}
                  </p>
                </div>
              </div>

              {/* Price and confirmation actions */}
              <div className="mt-8 pt-4 border-t border-[#2C1810]/15">
                <div className="flex items-center justify-between flex-row-reverse mb-6">
                  <div className="text-right">
                    <p className="text-[10px] text-[#2C1810]/60 font-bold uppercase tracking-wider">السعر الإجمالي للتوليفة</p>
                    <div className="flex items-baseline gap-1 mt-1 justify-end font-serif">
                      <span className="text-3xl font-bold text-[#2C1810]">{getBlendPrice()}</span>
                      <span className="text-sm font-semibold text-[#2C1810]/85 mr-1">ج.م</span>
                    </div>
                  </div>
                  
                  {/* Reset recipe button */}
                  <button
                    onClick={handleReset}
                    className="flex items-center gap-1 text-xs text-[#2C1810]/50 hover:text-[#C28E6F] font-sans cursor-pointer transition-colors"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span className="label-caps tracking-wider text-[#2C1810] hover:text-[#C28E6F] text-[10px] opacity-100">إعادة تعيين النسب</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-3">
                  <button
                    onClick={handleAddToOrder}
                    className={`w-full flex items-center justify-center gap-2 bg-[#2C1810] hover:bg-[#4D3427] text-white font-bold py-3.5 rounded-sm font-sans cursor-pointer transition-all ${
                      isSubmitting ? 'bg-emerald-600 text-white' : ''
                    }`}
                  >
                    {isSubmitting ? (
                      <>
                        <Check className="w-5 h-5" />
                        <span className="label-caps text-white tracking-wider opacity-100">تمت الإضافة للطلب!</span>
                      </>
                    ) : (
                      <>
                        <FileText className="w-5 h-5" />
                        <span className="label-caps text-white tracking-wider opacity-100">إضافة هذه الخلطة للطلب</span>
                      </>
                    )}
                  </button>

                  <p className="text-[10px] text-[#2C1810]/60 text-center font-sans mt-2">
                    * يمكنك الاحتفاظ بكود الخلطة المخصصة لتنفيذها بمطحنتنا عند زيارتك للمحل مباشرة.
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
