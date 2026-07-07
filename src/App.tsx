import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Coffee,
  ShoppingBag,
  Trash2,
  X,
  Plus,
  Minus,
  MessageSquare,
  Menu as MenuIcon,
  Phone,
  Info,
  CheckCircle2
} from 'lucide-react';
import Hero from './components/Hero';
import BeansExplorer from './components/BeansExplorer';
import Menu from './components/Menu';
import BlendCreator from './components/BlendCreator';
import Reviews from './components/Reviews';
import Footer from './components/Footer';

interface OrderItem {
  id: string;
  name: string;
  type: string;
  price: number;
  detail: string;
  qty: number;
}

export default function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [cartItems, setCartItems] = useState<OrderItem[]>([]);
  const [showNotification, setShowNotification] = useState<string | null>(null);

  // Add item to estimate
  const handleAddToQuote = (item: { name: string; type: string; price: number; detail: string }) => {
    setCartItems((prevItems) => {
      // Create a unique key based on name and description details
      const itemId = `${item.name}-${item.detail}`;
      const existing = prevItems.find((p) => p.id === itemId);

      if (existing) {
        return prevItems.map((p) => (p.id === itemId ? { ...p, qty: p.qty + 1 } : p));
      } else {
        return [...prevItems, { id: itemId, ...item, qty: 1 }];
      }
    });

    // Show temporary floating notification
    setShowNotification(item.name);
    setTimeout(() => {
      setShowNotification(null);
    }, 3000);
  };

  const handleUpdateQty = (itemId: string, diff: number) => {
    setCartItems((prevItems) =>
      prevItems
        .map((p) => {
          if (p.id === itemId) {
            const newQty = p.qty + diff;
            return newQty > 0 ? { ...p, qty: newQty } : null;
          }
          return p;
        })
        .filter((p): p is OrderItem => p !== null)
    );
  };

  const handleRemoveItem = (itemId: string) => {
    setCartItems((prevItems) => prevItems.filter((p) => p.id !== itemId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const calculateTotal = () => {
    return cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);
  };

  const totalQty = cartItems.reduce((sum, item) => sum + item.qty, 0);

  // Generate pre-filled WhatsApp Message Link
  const generateWhatsAppLink = () => {
    const phoneNumber = '201012345678'; // Egyptian phone number format
    let text = `مرحباً "مدينة القهوة" ☕️\nلقد قمت بتركيب طلبي التقديري من موقعكم الإلكتروني وأود تأكيده وتجهيزه:\n\n`;
    
    cartItems.forEach((item, index) => {
      text += `${index + 1}) *${item.name}* (${item.type})\n`;
      text += `   🏷️ تفاصيل: ${item.detail}\n`;
      text += `   🔢 العدد: ${item.qty} | السعر: ${item.price * item.qty} ج.م\n\n`;
    });

    text += `------------------------------------\n`;
    text += `💰 *الإجمالي التقديري للفاتورة:* ${calculateTotal()} ج.م\n`;
    text += `------------------------------------\n`;
    text += `هل الطلبات والخلطات متوفرة للاستلام أو التوصيل الآن؟ وشكراً لكم!`;

    return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#2C1810] font-sans selection:bg-[#2C1810] selection:text-[#FDFBF7] antialiased overflow-x-hidden relative">
      
      {/* Editorial Frame Layout (Thin classy borders around the viewport on large screens) */}
      <div className="hidden lg:block fixed inset-0 pointer-events-none border-[12px] border-[#2C1810]/5 z-50"></div>

      {/* 1. Transparent Header Navigation (Sticky) */}
      <header className="fixed top-0 inset-x-0 z-40 bg-[#FDFBF7]/90 backdrop-blur-md border-b border-[#2C1810]/10 px-4 md:px-8 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Dynamic Quote Cart Indicator Trigger */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative bg-[#2C1810] hover:bg-[#4D3427] text-[#FDFBF7] px-4 py-2.5 rounded-sm transition-all flex items-center gap-2 cursor-pointer border border-[#2C1810]"
              title="عرض حساب الطلب"
            >
              <ShoppingBag className="w-4 h-4 text-[#FDFBF7]" />
              <span className="text-xs font-bold font-sans hidden sm:inline label-caps tracking-widest text-[#FDFBF7] opacity-100">حساب طلبك التقديري</span>
              {totalQty > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-[#C28E6F] text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center animate-bounce shadow-md">
                  {totalQty}
                </span>
              )}
            </button>
          </div>

          {/* Desktop Navigation links (RTL flow) */}
          <nav className="hidden lg:flex items-center gap-8 text-sm font-semibold font-sans text-[#2C1810]/80">
            <button onClick={() => scrollToSection('reviews')} className="hover:text-[#C28E6F] transition-colors cursor-pointer pb-1 border-b border-transparent hover:border-[#C28E6F]">آراء العملاء</button>
            <button onClick={() => scrollToSection('blend-creator')} className="hover:text-[#C28E6F] transition-colors cursor-pointer pb-1 border-b border-transparent hover:border-[#C28E6F] font-bold text-[#C28E6F]">مبتكر خلطة البن 🌟</button>
            <button onClick={() => scrollToSection('menu')} className="hover:text-[#C28E6F] transition-colors cursor-pointer pb-1 border-b border-transparent hover:border-[#C28E6F]">المنيو والتقديم</button>
            <button onClick={() => scrollToSection('beans-explorer')} className="hover:text-[#C28E6F] transition-colors cursor-pointer pb-1 border-b border-transparent hover:border-[#C28E6F]">أنواع البن وأسعارها</button>
            <button onClick={() => scrollToSection('hero')} className="hover:text-[#C28E6F] transition-colors cursor-pointer pb-1 border-b border-transparent hover:border-[#C28E6F]">الرئيسية</button>
          </nav>

          {/* Brand Logo and Title */}
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => scrollToSection('hero')}>
            <span className="text-xl serif-display font-bold text-[#2C1810] tracking-wide">مدينة القهوة</span>
            <div className="p-2 bg-[#2C1810] rounded-sm text-[#FDFBF7] shadow-sm">
              <Coffee className="w-4 h-4" />
            </div>
          </div>

          {/* Mobile Hamburguer trigger */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-[#2C1810] hover:text-[#C28E6F]"
            >
              <MenuIcon className="w-6 h-6" />
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed top-[64px] inset-x-0 z-30 bg-[#FDFBF7] border-b border-[#2C1810]/15 p-6 lg:hidden shadow-xl"
          >
            <div className="flex flex-col gap-4 text-right font-sans">
              <button
                onClick={() => scrollToSection('hero')}
                className="py-2 text-[#2C1810] hover:text-[#C28E6F] font-semibold border-b border-[#2C1810]/5 text-sm"
              >
                الرئيسية
              </button>
              <button
                onClick={() => scrollToSection('beans-explorer')}
                className="py-2 text-[#2C1810] hover:text-[#C28E6F] font-semibold border-b border-[#2C1810]/5 text-sm"
              >
                أنواع البن وأسعارها
              </button>
              <button
                onClick={() => scrollToSection('menu')}
                className="py-2 text-[#2C1810] hover:text-[#C28E6F] font-semibold border-b border-[#2C1810]/5 text-sm"
              >
                المنيو والتقديم
              </button>
              <button
                onClick={() => scrollToSection('blend-creator')}
                className="py-2 text-[#C28E6F] hover:text-[#2C1810] font-bold border-b border-[#2C1810]/5 text-sm"
              >
                مبتكر خلطة البن الخاص 🌟
              </button>
              <button
                onClick={() => scrollToSection('reviews')}
                className="py-2 text-[#2C1810] hover:text-[#C28E6F] font-semibold border-b border-[#2C1810]/5 text-sm"
              >
                آراء العملاء
              </button>
              <button
                onClick={() => {
                  scrollToSection('footer');
                  setIsMobileMenuOpen(false);
                }}
                className="py-2 text-[#2C1810] hover:text-[#C28E6F] font-semibold text-sm"
              >
                موقعنا واتصل بنا
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Notification */}
      <AnimatePresence>
        {showNotification && (
          <motion.div
            initial={{ opacity: 0, y: 50, x: -50 }}
            animate={{ opacity: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, y: 20, x: -50 }}
            className="fixed bottom-6 left-6 z-50 bg-[#2C1810] border border-[#C28E6F]/30 text-[#FDFBF7] px-5 py-4 rounded-sm shadow-2xl flex items-center gap-3 font-sans text-sm md:max-w-md text-right flex-row-reverse"
          >
            <CheckCircle2 className="w-5 h-5 text-[#C28E6F] shrink-0" />
            <div>
              <p className="font-bold serif-display">تمت الإضافة للطلب بنجاح</p>
              <p className="text-xs text-[#FDFBF7]/80 mt-0.5">{showNotification}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Single Screen Scroll Sections */}
      <main className="pt-16">
        {/* Welcome Hero */}
        <Hero onNavigate={scrollToSection} />

        {/* Coffee Beans Explorer (Prices per quarter/half/kilo + grind types) */}
        <BeansExplorer onAddToQuote={handleAddToQuote} />

        {/* Drinks & Dessert Menu */}
        <Menu onAddToQuote={handleAddToQuote} />

        {/* Custom Blend Calculator */}
        <BlendCreator onAddToQuote={handleAddToQuote} />

        {/* Customer Reviews & Feedback Form */}
        <Reviews />
      </main>

      {/* Footer and Map Info */}
      <Footer />

      {/* 2. Side Estimate Drawer / Receipt Sheet (RTL) */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            {/* Backdrop */}
            <div
              className="fixed inset-0 z-50 bg-[#2C1810]/40 backdrop-blur-xs transition-opacity"
              onClick={() => setIsCartOpen(false)}
            />

            {/* Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 right-0 z-50 w-full max-w-md bg-[#FDFBF7] border-l border-[#2C1810]/15 shadow-2xl flex flex-col justify-between"
            >
              {/* Header */}
              <div className="p-6 border-b border-[#2C1810]/10 flex items-center justify-between flex-row-reverse">
                <div className="flex items-center gap-2 flex-row-reverse">
                  <div className="p-1.5 bg-[#2C1810]/5 rounded-sm text-[#2C1810]">
                    <ShoppingBag className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold serif-display text-[#2C1810]">حساب الطلب والأسعار</h3>
                </div>
                
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-1.5 hover:bg-[#2C1810]/5 rounded-sm text-[#2C1810]/60 hover:text-[#2C1810] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Items List */}
              <div className="p-6 overflow-y-auto flex-1 space-y-4">
                {cartItems.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center p-8 space-y-4">
                    <div className="p-5 bg-[#2C1810]/5 rounded-full text-[#2C1810]/20">
                      <Coffee className="w-16 h-16" />
                    </div>
                    <div>
                      <p className="font-bold text-[#2C1810] serif-display text-lg">حساب الطلب فارغ حالياً</p>
                      <p className="text-xs text-[#2C1810]/60 mt-1 leading-relaxed font-sans">
                        اضغط على زر "إضافة للطلب" على أي نوع بن أو مشروب من القائمة ليتم إضافته وحساب السعر فوراً.
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        setIsCartOpen(false);
                        scrollToSection('beans-explorer');
                      }}
                      className="text-xs text-[#FDFBF7] bg-[#2C1810] border border-[#2C1810] px-4 py-2 rounded-sm hover:bg-[#4D3427] transition-all font-sans cursor-pointer font-semibold label-caps tracking-wider opacity-100"
                    >
                      تصفح البن المتاح
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="flex justify-between items-center text-xs text-[#2C1810]/60 flex-row-reverse border-b border-[#2C1810]/10 pb-2">
                      <span className="label-caps tracking-wider">المنتج والنوع</span>
                      <span className="label-caps tracking-wider">السعر الإجمالي</span>
                    </div>

                    {cartItems.map((item) => (
                      <div
                        key={item.id}
                        className="bg-white p-4 rounded-sm border border-[#2C1810]/10 flex flex-col gap-3 text-right shadow-xs"
                      >
                        <div className="flex justify-between items-start flex-row-reverse">
                          <div>
                            <h4 className="font-bold text-sm text-[#2C1810] font-sans">{item.name}</h4>
                            <p className="text-[11px] text-[#C28E6F] mt-0.5 font-sans font-semibold">{item.type}</p>
                            <p className="text-[10px] text-[#2C1810]/60 leading-relaxed mt-1 font-sans">
                              {item.detail}
                            </p>
                          </div>
                          <div className="text-left font-serif">
                            <span className="font-bold text-[#2C1810] text-lg">
                              {item.price * item.qty}
                            </span>
                            <span className="text-[11px] text-[#2C1810]/60 mr-1">ج.م</span>
                          </div>
                        </div>

                        {/* Qty controller and Delete */}
                        <div className="flex items-center justify-between pt-2 border-t border-[#2C1810]/10">
                          <button
                            onClick={() => handleRemoveItem(item.id)}
                            className="text-[#2C1810]/40 hover:text-rose-600 p-1 rounded-sm hover:bg-rose-500/5 transition-colors cursor-pointer"
                            title="حذف البند"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>

                          <div className="flex items-center gap-2 bg-[#FDFBF7] rounded-sm p-1 border border-[#2C1810]/10">
                            <button
                              onClick={() => handleUpdateQty(item.id, 1)}
                              className="p-1 hover:bg-[#2C1810]/5 text-[#2C1810] rounded-sm cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                            <span className="text-xs font-bold text-[#2C1810] px-2 font-mono">
                              {item.qty}
                            </span>
                            <button
                              onClick={() => handleUpdateQty(item.id, -1)}
                              className="p-1 hover:bg-[#2C1810]/5 text-[#2C1810] rounded-sm cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </>
                )}
              </div>

              {/* Drawer Footer with calculations */}
              {cartItems.length > 0 && (
                <div className="p-6 border-t border-[#2C1810]/15 bg-[#FDFBF7]">
                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between flex-row-reverse text-sm font-sans text-[#2C1810]/75">
                      <span>عدد الأصناف الكلي:</span>
                      <span className="font-bold">{totalQty}</span>
                    </div>

                    <div className="flex justify-between items-baseline flex-row-reverse pt-2 border-t border-[#2C1810]/10">
                      <span className="text-base font-bold text-[#2C1810] serif-display">إجمالي السعر التقديري:</span>
                      <div className="font-serif">
                        <span className="text-3xl font-bold text-[#2C1810]">{calculateTotal()}</span>
                        <span className="text-xs text-[#2C1810]/70 font-semibold mr-1">جنيه</span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-2.5">
                    <a
                      href={generateWhatsAppLink()}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full bg-[#2C1810] hover:bg-[#4D3427] text-[#FDFBF7] font-bold py-3.5 rounded-sm font-sans flex items-center justify-center gap-2 text-sm shadow-md cursor-pointer transition-all hover:shadow-lg"
                    >
                      <MessageSquare className="w-4 h-4" />
                      إرسال الطلب والتوليفات عبر واتساب
                    </a>

                    <div className="flex gap-2">
                      <button
                        onClick={handleClearCart}
                        className="w-1/3 bg-[#2C1810]/5 hover:bg-rose-500/5 text-rose-700/80 hover:text-rose-800 border border-[#2C1810]/10 text-xs font-sans py-2.5 rounded-sm transition-all cursor-pointer"
                      >
                        مسح الكل
                      </button>
                      <button
                        onClick={() => setIsCartOpen(false)}
                        className="w-2/3 bg-transparent hover:bg-[#2C1810]/5 text-[#2C1810] border border-[#2C1810]/15 text-xs font-sans py-2.5 rounded-sm transition-all cursor-pointer"
                      >
                        متابعة استكشاف المنيو
                      </button>
                    </div>
                  </div>

                  <div className="flex items-start gap-2 bg-[#2C1810]/5 border border-[#2C1810]/10 p-3 rounded-sm mt-4 text-[10px] text-[#2C1810]/60 text-right leading-relaxed flex-row-reverse">
                    <Info className="w-3.5 h-3.5 text-[#C28E6F] shrink-0 mt-0.5" />
                    <p>
                      * هذه الفاتورة هي محاكاة تقديرية لحساب مجموع أسعار البن والمشروبات التي اخترتها. عند الضغط على إرسال، سنقوم بفتح محادثة واتساب آمنة وتجهيز طلبك على الفور.
                    </p>
                  </div>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
}
