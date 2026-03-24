export interface Product {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  image: string;
  category: 'juice' | 'cleanse' | 'shot';
  benefits: string[];
  ingredients: string[];
  isBestseller?: boolean;
  rating: number;
  reviews: number;
}

export const products: Product[] = [
  {
    id: 'green-detox',
    name: 'Green Detox',
    subtitle: 'Deep Cleanse & Alkalize',
    price: 8.50,
    image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&q=80&w=800',
    category: 'juice',
    benefits: ['Detoxification', 'Digestion', 'Immunity'],
    ingredients: ['Kale', 'Spinach', 'Cucumber', 'Celery', 'Lemon', 'Ginger'],
    isBestseller: true,
    rating: 4.9,
    reviews: 342,
  },
  {
    id: 'immunity-boost',
    name: 'Immunity Boost',
    subtitle: 'Vitamin C Powerhouse',
    price: 8.50,
    image: 'https://images.unsplash.com/photo-1622597467836-f38240662c8b?auto=format&fit=crop&q=80&w=800',
    category: 'juice',
    benefits: ['Immune Support', 'Energy', 'Skin Health'],
    ingredients: ['Orange', 'Carrot', 'Turmeric', 'Lemon', 'Black Pepper'],
    isBestseller: true,
    rating: 4.8,
    reviews: 215,
  },
  {
    id: 'beet-energy',
    name: 'Beet Energy',
    subtitle: 'Pre-Workout Stamina',
    price: 9.00,
    image: 'https://images.unsplash.com/photo-1595981267035-7b04d84e511e?auto=format&fit=crop&q=80&w=800',
    category: 'juice',
    benefits: ['Endurance', 'Blood Flow', 'Recovery'],
    ingredients: ['Beetroot', 'Apple', 'Lemon', 'Ginger'],
    isBestseller: false,
    rating: 4.7,
    reviews: 128,
  },
  {
    id: 'charcoal-lemonade',
    name: 'Charcoal Lemonade',
    subtitle: 'Toxin Binder',
    price: 7.50,
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=800',
    category: 'juice',
    benefits: ['Detox', 'Hangover Relief', 'Digestion'],
    ingredients: ['Activated Charcoal', 'Lemon', 'Agave', 'Alkaline Water'],
    isBestseller: true,
    rating: 4.9,
    reviews: 412,
  },
  {
    id: 'ginger-shot',
    name: 'Ginger Fire Shot',
    subtitle: 'Instant Immunity',
    price: 4.50,
    image: 'https://images.unsplash.com/photo-1615486171448-4afd3df8ef8c?auto=format&fit=crop&q=80&w=800',
    category: 'shot',
    benefits: ['Immunity', 'Digestion', 'Anti-inflammatory'],
    ingredients: ['Ginger', 'Lemon', 'Cayenne'],
    isBestseller: true,
    rating: 4.9,
    reviews: 512,
  },
  {
    id: '3-day-cleanse',
    name: '3-Day Reset Cleanse',
    subtitle: 'Full Body Detox',
    price: 115.00,
    image: 'https://images.unsplash.com/photo-1589733955941-5eeaf752f6dd?auto=format&fit=crop&q=80&w=800',
    category: 'cleanse',
    benefits: ['Weight Loss', 'Energy Reset', 'Clear Skin'],
    ingredients: ['18 Assorted Juices', '3 Wellness Shots'],
    isBestseller: true,
    rating: 4.8,
    reviews: 890,
  }
];
