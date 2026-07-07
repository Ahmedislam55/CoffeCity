export interface CoffeeBean {
  id: string;
  name: string;
  arabicName: string;
  origin: string;
  arabicOrigin: string;
  roastLevel: 'light' | 'medium' | 'dark';
  arabicRoastLevel: string;
  notes: string[];
  arabicNotes: string[];
  acidity: number; // 1 to 5
  body: number; // 1 to 5
  pricePer250g: number;
  pricePer500g: number;
  pricePerKg: number;
  description: string;
  arabicDescription: string;
  image: string;
}

export interface MenuItem {
  id: string;
  name: string;
  arabicName: string;
  category: 'hot' | 'cold' | 'dessert' | 'brewing';
  arabicCategory: string;
  price: number;
  description: string;
  arabicDescription: string;
  isPopular?: boolean;
}

export interface Review {
  id: string;
  name: string;
  rating: number; // 1 to 5
  comment: string;
  coffeeType?: string;
  date: string;
}
