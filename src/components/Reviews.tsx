import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { INITIAL_REVIEWS } from '../data';
import { Review } from '../types';
import { Star, MessageSquare, Send, Check } from 'lucide-react';

export default function Reviews() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [name, setName] = useState('');
  const [comment, setComment] = useState('');
  const [rating, setRating] = useState(5);
  const [coffeeType, setCoffeeType] = useState('بن يمني حرازي فاخر');
  const [isSuccess, setIsSuccess] = useState(false);

  // Load reviews from localStorage on mount, fall back to initial reviews
  useEffect(() => {
    const saved = localStorage.getItem('madinat_alkahwa_reviews');
    if (saved) {
      try {
        setReviews(JSON.parse(saved));
      } catch (e) {
        setReviews(INITIAL_REVIEWS);
      }
    } else {
      setReviews(INITIAL_REVIEWS);
    }
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) return;

    const newReview: Review = {
      id: `rev-${Date.now()}`,
      name: name.trim(),
      rating,
      comment: comment.trim(),
      coffeeType,
      date: 'الآن'
    };

    const updated = [newReview, ...reviews];
    setReviews(updated);
    localStorage.setItem('madinat_alkahwa_reviews', JSON.stringify(updated));

    // Reset Form
    setName('');
    setComment('');
    setRating(5);
    setCoffeeType('بن يمني حرازي فاخر');
    setIsSuccess(true);

    setTimeout(() => {
      setIsSuccess(false);
    }, 2500);
  };

  return (
    <section id="reviews" className="py-24 bg-[#FDFBF7] text-[#2C1810] border-t border-[#2C1810]/10">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="label-caps tracking-widest text-[#C28E6F]">رأي عملائنا</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4 text-[#2C1810] serif-display">آراء زوار مدينة القهوة</h2>
          <div className="h-[2px] w-20 bg-[#2C1810] mx-auto mb-4" />
          <p className="text-[#2C1810]/70 font-sans text-sm md:text-base leading-relaxed">
            ثقتكم وآراؤكم هي وقود رحلتنا لتقديم أفضل حبوب بن في العالم. شاركنا تجربتك ورأيك الصريح بخصوص قهوتنا وخدماتنا.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Right Column: Write a review */}
          <div className="lg:col-span-5 bg-white border border-[#2C1810]/10 rounded-sm p-6 md:p-8 text-right shadow-sm">
            <h3 className="text-base font-bold text-[#2C1810] mb-6 flex items-center gap-2 justify-start flex-row-reverse">
              <MessageSquare className="w-4 h-4 text-[#C28E6F]" />
              <span className="label-caps tracking-wider opacity-100 text-[#2C1810]">أضف رأيك وتقييمك للمحل</span>
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4 font-sans text-right">
              {/* Name */}
              <div>
                <label className="block text-[10px] font-bold text-[#2C1810]/80 mb-1.5 uppercase tracking-wider">اسمك بالكامل</label>
                <input
                  type="text"
                  required
                  placeholder="مثال: أحمد محمد علي"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#FDFBF7] border border-[#2C1810]/15 focus:border-[#2C1810] rounded-sm px-4 py-3 text-sm text-[#2C1810] focus:outline-hidden placeholder-[#2C1810]/30 text-right"
                />
              </div>

              {/* Coffee Tried */}
              <div>
                <label className="block text-[10px] font-bold text-[#2C1810]/80 mb-1.5 uppercase tracking-wider">ما هي القهوة التي جربتها؟</label>
                <select
                  value={coffeeType}
                  onChange={(e) => setCoffeeType(e.target.value)}
                  className="w-full bg-[#FDFBF7] border border-[#2C1810]/15 focus:border-[#2C1810] rounded-sm px-4 py-3 text-sm text-[#2C1810] focus:outline-hidden text-right"
                >
                  <option value="بن يمني حرازي فاخر">بن يمني حرازي فاخر</option>
                  <option value="بن إثيوبي ييرغاشيف">بن إثيوبي ييرغاشيف</option>
                  <option value="بن كولومبي سوبريمو">بن كولومبي سوبريمو</option>
                  <option value="بن برازيلي سانتوس">بن برازيلي سانتوس</option>
                  <option value="بن إندونيسي سومطرة">بن إندونيسي سومطرة</option>
                  <option value="قهوة فرنسي بندق فاخرة">قهوة فرنسي بندق فاخرة</option>
                  <option value="قهوة تركي كلاسيك">قهوة تركي كلاسيك</option>
                  <option value="آيس سبانش لاتيه">آيس سبانش لاتيه</option>
                  <option value="توليفة بن مخصصة">توليفة بن مخصصة من المبتكر</option>
                </select>
              </div>

              {/* Stars Selector */}
              <div>
                <label className="block text-[10px] font-bold text-[#2C1810]/80 mb-1.5 uppercase tracking-wider">تقييمك بالنجوم</label>
                <div className="flex gap-2 justify-start flex-row-reverse mt-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      className="text-[#C28E6F] focus:outline-hidden transition-all scale-110 hover:scale-125 cursor-pointer"
                    >
                      <Star
                        className="w-6 h-6"
                        fill={star <= rating ? 'currentColor' : 'transparent'}
                        stroke="currentColor"
                        strokeWidth={2}
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Comment */}
              <div>
                <label className="block text-[10px] font-bold text-[#2C1810]/80 mb-1.5 uppercase tracking-wider">تعليقك وتقييمك الصريح</label>
                <textarea
                  required
                  rows={4}
                  placeholder="اكتب تجربتك مع البن أو المذاق أو الخدمة..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="w-full bg-[#FDFBF7] border border-[#2C1810]/15 focus:border-[#2C1810] rounded-sm p-4 text-sm text-[#2C1810] focus:outline-hidden placeholder-[#2C1810]/30 text-right resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSuccess}
                className={`w-full py-3.5 rounded-sm font-bold flex items-center justify-center gap-2 cursor-pointer transition-all ${
                  isSuccess
                    ? 'bg-emerald-600 text-white'
                    : 'bg-[#2C1810] hover:bg-[#4D3427] text-white shadow-xs'
                }`}
              >
                {isSuccess ? (
                  <>
                    <Check className="w-5 h-5" />
                    تم نشر تقييمك بنجاح! شكراً لك
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span className="label-caps tracking-wider text-white opacity-100">إرسال التقييم للموقع</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Left Column: Reviews List */}
          <div className="lg:col-span-7 space-y-4 max-h-[580px] overflow-y-auto pr-2">
            <AnimatePresence initial={false}>
              {reviews.map((rev) => (
                <motion.div
                  key={rev.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="bg-white border border-[#2C1810]/10 rounded-sm p-5 md:p-6 text-right shadow-xs"
                >
                  <div className="flex justify-between items-start flex-row-reverse mb-3">
                    {/* Stars and name */}
                    <div>
                      <h4 className="font-bold text-base text-[#2C1810] font-sans">{rev.name}</h4>
                      <div className="flex gap-1 justify-start flex-row-reverse mt-1 text-[#C28E6F]">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className="w-3.5 h-3.5"
                            fill={i < rev.rating ? 'currentColor' : 'transparent'}
                            stroke="currentColor"
                          />
                        ))}
                      </div>
                    </div>

                    {/* Meta info */}
                    <div className="text-left">
                      <span className="text-[10px] text-[#2C1810]/50 font-sans block">{rev.date}</span>
                      {rev.coffeeType && (
                        <span className="text-[10px] text-[#2C1810] bg-[#2C1810]/5 border border-[#2C1810]/15 px-2.5 py-0.5 rounded-sm mt-1 inline-block font-sans font-semibold">
                          جرب: {rev.coffeeType}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Comment Text */}
                  <p className="text-sm text-[#2C1810]/80 leading-relaxed font-sans mt-2">
                    {rev.comment}
                  </p>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
