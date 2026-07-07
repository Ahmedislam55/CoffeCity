import { CoffeeBean, MenuItem, Review } from './types';

export const COFFEE_BEANS: CoffeeBean[] = [
  {
    id: 'yemeni-harazi',
    name: 'Yemeni Harazi',
    arabicName: 'بن يمني حرازي فاخر',
    origin: 'Yemen (Haraz Mountains)',
    arabicOrigin: 'اليمن (جبال حراز الأثرية)',
    roastLevel: 'medium',
    arabicRoastLevel: 'وسط',
    notes: ['Dark Chocolate', 'Dried Fruits', 'Spicy', 'Winey'],
    arabicNotes: ['شوكولاتة داكنة', 'فواكه مجففة', 'توابل عطرية', 'قوام نبيذي'],
    acidity: 4,
    body: 5,
    pricePer250g: 350,
    pricePer500g: 680,
    pricePerKg: 1300,
    description: 'One of the oldest and rarest coffee types in the world. Grown at altitudes exceeding 2200 meters. Extremely complex flavor with notes of dried fruit and chocolate.',
    arabicDescription: 'من أعرق وأندر أنواع البن في العالم. يُزرع على ارتفاعات شاهقة تتجاوز 2200 متر عن سطح البحر. يتميز بنكهة معقدة وغنية تجمع بين عبق التوابل وحلاوة الفواكه المجففة والشوكولاتة.',
    image: 'https://images.unsplash.com/photo-1610632380989-680479d241e8?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'ethiopian-yirgacheffe',
    name: 'Ethiopian Yirgacheffe',
    arabicName: 'بن إثيوبي ييرغاشيف',
    origin: 'Ethiopia (Yirgacheffe)',
    arabicOrigin: 'إثيوبيا (منطقة ييرغاشيف)',
    roastLevel: 'light',
    arabicRoastLevel: 'فاتح',
    notes: ['Floral', 'Jasmine', 'Lemon Twist', 'Black Tea'],
    arabicNotes: ['ياسمين عطري', 'حمضيات خفيفة', 'شاي أسود', 'قوام خفيف'],
    acidity: 5,
    body: 2,
    pricePer250g: 240,
    pricePer500g: 460,
    pricePerKg: 880,
    description: 'Known for its distinct floral aroma and bright, tea-like body. Carefully washed processed to bring out clear jasmine and citrus notes.',
    arabicDescription: 'موطن القهوة الأصيل. يتميز برائحة الزهور الفواحة وقوام خفيف يشبه الشاي. معالج بالطريقة المغسولة لإبراز إيحاءات الياسمين والحمضيات النظيفة.',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'colombian-supremo',
    name: 'Colombian Supremo',
    arabicName: 'بن كولومبي سوبريمو',
    origin: 'Colombia (Andes)',
    arabicOrigin: 'كولومبيا (مرتفعات الأنديز)',
    roastLevel: 'medium',
    arabicRoastLevel: 'وسط',
    notes: ['Caramel', 'Brown Sugar', 'Red Apples', 'Creamy'],
    arabicNotes: ['كراميل دافئ', 'سكر بني', 'تفاح أحمر', 'قوام كريمي'],
    acidity: 3,
    body: 4,
    pricePer250g: 190,
    pricePer500g: 365,
    pricePerKg: 700,
    description: 'Superbly balanced coffee with rich caramel sweetness and a highly pleasant creamy body. Ideal for daily brewing and premium espresso.',
    arabicDescription: 'قهوة متوازنة للغاية تمتاز بحلاوة الكراميل الغنية وقوام كريمي ممتع ومخملي. مثالية للتحضير اليومي كقهوة فلتر أو إسبريسو فاخر ذو كريمة غنية.',
    image: 'https://images.unsplash.com/photo-1507133750040-4a8f57021571?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'brazilian-santos',
    name: 'Brazilian Santos',
    arabicName: 'بن برازيلي سانتوس',
    origin: 'Brazil (Minas Gerais)',
    arabicOrigin: 'البرازيل (ميناس جيرايس)',
    roastLevel: 'dark',
    arabicRoastLevel: 'غامق',
    notes: ['Roasted Nuts', 'Milk Chocolate', 'Low Acidity', 'Full Body'],
    arabicNotes: ['مكسرات محمصة', 'شوكولاتة بالحليب', 'حموضة منخفضة جداً', 'قوام ثقيل'],
    acidity: 1,
    body: 4,
    pricePer250g: 140,
    pricePer500g: 270,
    pricePerKg: 520,
    description: 'Smooth, mild flavor with clear notes of nuts and chocolate. Extremely low acidity, making it the perfect foundation for custom Turkish coffee blends.',
    arabicDescription: 'نكهة ناعمة ومعتدلة مع إيحاءات واضحة للمكسرات المحمصة وشوكولاتة الحليب. حموضته منخفضة للغاية، مما يجعله القاعدة الذهبية المثالية لخلطات القهوة التركية والفرنسية.',
    image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'indonesian-sumatra',
    name: 'Indonesian Sumatra',
    arabicName: 'بن إندونيسي سومطرة',
    origin: 'Indonesia (Sumatra Gayo)',
    arabicOrigin: 'إندونيسيا (غابات سومطرة غايو)',
    roastLevel: 'dark',
    arabicRoastLevel: 'غامق',
    notes: ['Earthy', 'Spiced Wood', 'Herbal', 'Very Bold'],
    arabicNotes: ['إيحاء ترابي مميز', 'أخشاب عطرية', 'نكهة عشبية دافئة', 'قوام شديد الكثافة'],
    acidity: 2,
    body: 5,
    pricePer250g: 210,
    pricePer500g: 400,
    pricePerKg: 760,
    description: 'Processed using the traditional Wet Hulled method, giving it a heavy body, intense herbaceous spiciness, and deep rustic complexity.',
    arabicDescription: 'تُعالج بطريقة "التقشير الرطب" التقليدية، مما يمنحها قواماً شديد الكثافة ونكهات عشبية حارة ودافئة مع حموضة تكاد تكون منعدمة وعمق ترابي كلاسيكي.',
    image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&q=80&w=600'
  }
];

export const MENU_ITEMS: MenuItem[] = [
  // Hot Coffee
  {
    id: 'turkish-classic',
    name: 'Classic Turkish Coffee',
    arabicName: 'قهوة تركي كلاسيك (سادة/محوج)',
    category: 'hot',
    arabicCategory: 'مشروبات ساخنة',
    price: 35,
    description: 'Finely ground Arabic coffee brewed in traditional copper pots with or without custom cardamom spices.',
    arabicDescription: 'بن مطحون ناعم جداً ومحضر ببطء في الكنكة النحاسية مع رغوة كثيفة مميزة. متوفرة سادة أو محوجة بالهيل والقرنفل وجوزة الطيب.'
  },
  {
    id: 'turkish-french',
    name: 'French Hazelnut Coffee',
    arabicName: 'قهوة فرنسي بندق فاخرة',
    category: 'hot',
    arabicCategory: 'مشروبات ساخنة',
    price: 45,
    description: 'A creamy, comforting blend of finely ground coffee, milk, and premium roasted hazelnut extract.',
    arabicDescription: 'مزيج كريمي ناعم من البن المطحون الفاخر مع الحليب الساخن ونكهة البندق المحمص الدافئة التي تذوب في الفم.',
    isPopular: true
  },
  {
    id: 'espresso-double',
    name: 'Double Espresso',
    arabicName: 'إسبريسو دبل',
    category: 'hot',
    arabicCategory: 'مشروبات ساخنة',
    price: 40,
    description: 'A concentrated double shot of espresso extracted under high pressure with premium golden crema.',
    arabicDescription: 'جرعة مركزة ومزدوجة من قهوة الإسبريسو الغنية، مستخلصة تحت ضغط عالٍ للحصول على نكهة قوية ورغوة ذهبية (كريمة) مثالية.'
  },
  {
    id: 'lathe-art',
    name: 'Cafe Latte',
    arabicName: 'كافيه لاتيه',
    category: 'hot',
    arabicCategory: 'مشروبات ساخنة',
    price: 55,
    description: 'A single shot of espresso with steamed milk and a thin layer of microfoam on top.',
    arabicDescription: 'جرعة إسبريسو غنية ممزوجة بالحليب المبخر الساخن، تعلوها طبقة مخملية رقيقة من رغوة الحليب ورسمة فنية مميزة.'
  },
  {
    id: 'flat-white',
    name: 'Flat White',
    arabicName: 'فلات وايت كلاسيكي',
    category: 'hot',
    arabicCategory: 'مشروبات ساخنة',
    price: 60,
    description: 'Double ristretto shots with silky microfoamed milk, creating a strong yet velvety coffee flavour.',
    arabicDescription: 'قهوة غنية وقوية تتكون من جرعتين ريستريتو مركزتين مع حليب مبخر ناعم جداً وقوام مخملي مكثف.',
    isPopular: true
  },
  {
    id: 'cappuccino',
    name: 'Cappuccino',
    arabicName: 'كابتشينو كلاسيك',
    category: 'hot',
    arabicCategory: 'مشروبات ساخنة',
    price: 55,
    description: 'Equal parts espresso, steamed milk, and rich milk foam, dusted with fine cocoa powder.',
    arabicDescription: 'توازن مثالي بين إسبريسو الساخن والحليب المبخر ورغوة الحليب الكثيفة، مع رشة رقيقة من كاكاو مدينة القهوة الفاخر.'
  },

  // Cold Drinks
  {
    id: 'iced-spanish',
    name: 'Iced Spanish Latte',
    arabicName: 'آيس سبانش لاتيه',
    category: 'cold',
    arabicCategory: 'مشروبات باردة',
    price: 70,
    description: 'Espresso poured over condensed sweetened milk, fresh cold milk, and crushed ice.',
    arabicDescription: 'مشروب الصيف الأكثر مبيعاً! إسبريسو مركز يُصب فوق حليب مكثف محلى وحليب بارد طازج مع قطع الثلج المنعشة.',
    isPopular: true
  },
  {
    id: 'cold-brew-gold',
    name: 'Signature Cold Brew',
    arabicName: 'كولد برو منقوع 18 ساعة',
    category: 'cold',
    arabicCategory: 'مشروبات باردة',
    price: 65,
    description: 'Single-origin Ethiopian beans slowly steeped in cold filtered water for 18 hours, served clean and cold.',
    arabicDescription: 'قهوة مثلجة نقية محضرة من البن الإثيوبي الفاخر، تُنقع في الماء المفلتر البارد ببطء لمدة 18 ساعة لاستخلاص حلاوة القهوة وحموضتها الطبيعية الهادئة.'
  },
  {
    id: 'iced-caramel-macchiato',
    name: 'Iced Caramel Macchiato',
    arabicName: 'آيس كراميل ماكياتو',
    category: 'cold',
    arabicCategory: 'مشروبات باردة',
    price: 75,
    description: 'Cold milk flavored with vanilla syrup, marked with espresso, and drizzled with rich caramel sauce.',
    arabicDescription: 'حليب بارد منعش بنكهة الفانيليا الغنية، مغطى بجرعة إسبريسو وخطوط متداخلة من صوص الكراميل الدافئ واللذيذ.'
  },

  // Brewing
  {
    id: 'v60-drip',
    name: 'V60 Specialty Drip Coffee',
    arabicName: 'قهوة مختصة V60 تقطير',
    category: 'brewing',
    arabicCategory: 'أدوات التقطير والمختصة',
    price: 80,
    description: 'Filter coffee extracted using V60 dripper. Choose your single-origin beans for a pure, aromatic cup.',
    arabicDescription: 'قهوة مقطرة كلاسيكية تُحضر بدقة متناهية وبنسب استخلاص مدروسة عبر قمع V60 لتستمتع بالنكهات الأصلية الدقيقة للبن المختار.'
  },
  {
    id: 'chemex-drip',
    name: 'Chemex Pure Brew',
    arabicName: 'كيمكس بريود نقي',
    category: 'brewing',
    arabicCategory: 'أدوات التقطير والمختصة',
    price: 90,
    description: 'Brewed with thick fiber Chemex filters, yielding an exceptionally clean and elegant cup of coffee.',
    arabicDescription: 'تُحضر باستخدام فلاتر كيمكس الورقية السميكة الخاصة، لتعطيك فنجاناً فائق النقاء والنظافة، خالي تماماً من الزيوت والشوائب.'
  },

  // Desserts
  {
    id: 'chocolate-fudge',
    name: 'Molten Chocolate Cake',
    arabicName: 'مولتن كيك الشوكولاتة الذائبة',
    category: 'dessert',
    arabicCategory: 'الحلويات المرافقة للقهوة',
    price: 60,
    description: 'Warm chocolate cake filled with a gooey chocolate center, served with vanilla ice cream.',
    arabicDescription: 'كيك الشوكولاتة الساخن والشهي المحشو بالشوكولاتة الذائبة الفاخرة، يُقدم دافئاً مع كرة من آيس كريم الفانيليا الغني.'
  },
  {
    id: 'cookies-giant',
    name: 'Giant Double Chocolate Cookie',
    arabicName: 'كوكيز عملاق بقطع الشوكولاتة دبل',
    category: 'dessert',
    arabicCategory: 'الحلويات المرافقة للقهوة',
    price: 45,
    description: 'Freshly baked cookie loaded with dark and milk chocolate chunks, soft in the center.',
    arabicDescription: 'كوكيز مخبوز طازجاً غني بقطع شوكولاتة الحليب والشوكولاتة الداكنة، مقرمش من الأطراف وذائب وناعم في المنتصف.',
    isPopular: true
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    name: 'محمود عبد العزيز',
    rating: 5,
    comment: 'البن اليمني الحرازي عندهم حكاية تانية خالص! التخمير والنكهة مظبوطة بالملي، والمحل ريحته تجيبك من آخر الشارع.',
    coffeeType: 'بن يمني حرازي فاخر',
    date: 'منذ يومين'
  },
  {
    id: 'rev-2',
    name: 'سلمى الشافعي',
    rating: 5,
    comment: 'مشروب الآيس سبانش لاتيه يجنن، والقهوة التركي المحوجة ريحتها وهمية، اشتريت تمن كيلو بن بندق فرنسي وطعمه خرافة.',
    coffeeType: 'قهوة فرنسي بندق فاخرة',
    date: 'منذ 5 أيام'
  },
  {
    id: 'rev-3',
    name: 'أحمد أمين',
    rating: 4,
    comment: 'البن الكولومبي متوازن جداً للاسبريسو اليومي، الكريمة بتاعته ثقيلة وغنية، جربت برضه الكيمكس عندهم واستخلاصهم للبن الإثيوبي ممتاز.',
    coffeeType: 'بن كولومبي سوبريمو',
    date: 'منذ أسبوع'
  }
];
