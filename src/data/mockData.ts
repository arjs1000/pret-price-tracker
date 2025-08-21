import type { Database } from '../lib/supabase';

type Dish = Database['public']['Tables']['dishes']['Row'];
type PriceHistory = Database['public']['Tables']['price_history']['Row'];

export interface MockDishWithPrices extends Dish {
  price_history: PriceHistory[];
  current_price?: number;
  price_change?: number;
  price_change_percent?: number;
}

// Generate realistic price history data
const generatePriceHistory = (basePrice: number, days: number = 30): PriceHistory[] => {
  const history: PriceHistory[] = [];
  let currentPrice = basePrice;
  
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    
    // Add some realistic price variation (±5%)
    const variation = (Math.random() - 0.5) * 0.1;
    currentPrice = Math.max(basePrice * (1 + variation), basePrice * 0.8);
    
    history.push({
      id: `mock-price-${i}`,
      dish_id: 'mock-dish-id',
      price: Math.round(currentPrice),
      date: date.toISOString().split('T')[0],
      created_at: date.toISOString(),
      created_by: null
    });
  }
  
  return history.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
};

export const mockDishes: MockDishWithPrices[] = [
  {
    id: '1',
    name: 'Chicken Caesar Wrap',
    description: 'Classic Caesar salad wrapped with grilled chicken breast',
    category: 'wraps',
    is_featured: true,
    is_hidden: false,
    image_url: 'https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg?auto=compress&cs=tinysrgb&w=400',
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z',
    price_history: generatePriceHistory(450),
    current_price: 450,
    price_change: 15,
    price_change_percent: 3.4
  },
  {
    id: '2',
    name: 'Tuna Mayo Baguette',
    description: 'Fresh tuna mayo on artisan baguette with crisp lettuce',
    category: 'sandwiches',
    is_featured: true,
    is_hidden: false,
    image_url: 'https://images.pexels.com/photos/1603901/pexels-photo-1603901.jpeg?auto=compress&cs=tinysrgb&w=400',
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z',
    price_history: generatePriceHistory(395),
    current_price: 395,
    price_change: -10,
    price_change_percent: -2.5
  },
  {
    id: '3',
    name: 'Vegetarian Mezze Salad',
    description: 'Mediterranean vegetarian salad bowl with hummus and falafel',
    category: 'salads',
    is_featured: false,
    is_hidden: false,
    image_url: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400',
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z',
    price_history: generatePriceHistory(520),
    current_price: 520,
    price_change: 25,
    price_change_percent: 5.1
  },
  {
    id: '4',
    name: 'Ham & Cheese Croissant',
    description: 'Buttery croissant with premium ham and mature cheddar',
    category: 'snacks',
    is_featured: true,
    is_hidden: false,
    image_url: 'https://images.pexels.com/photos/2067396/pexels-photo-2067396.jpeg?auto=compress&cs=tinysrgb&w=400',
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z',
    price_history: generatePriceHistory(295),
    current_price: 295,
    price_change: 0,
    price_change_percent: 0
  },
  {
    id: '5',
    name: 'Flat White',
    description: 'Rich espresso with perfectly steamed milk',
    category: 'drinks',
    is_featured: false,
    is_hidden: false,
    image_url: 'https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=400',
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z',
    price_history: generatePriceHistory(285),
    current_price: 285,
    price_change: 5,
    price_change_percent: 1.8
  },
  {
    id: '6',
    name: 'Chocolate Croissant',
    description: 'All-butter pastry with rich Belgian chocolate filling',
    category: 'desserts',
    is_featured: false,
    is_hidden: false,
    image_url: 'https://images.pexels.com/photos/2067396/pexels-photo-2067396.jpeg?auto=compress&cs=tinysrgb&w=400',
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z',
    price_history: generatePriceHistory(265),
    current_price: 265,
    price_change: -5,
    price_change_percent: -1.9
  },
  {
    id: '7',
    name: 'BBQ Chicken Pizza',
    description: 'Stone-baked pizza with BBQ chicken and roasted peppers', 
    category: 'snacks',
    is_featured: true,
    is_hidden: false,
    image_url: 'https://images.pexels.com/photos/315755/pexels-photo-315755.jpeg?auto=compress&cs=tinysrgb&w=400',
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z',
    price_history: generatePriceHistory(595),
    current_price: 595,
    price_change: 20,
    price_change_percent: 3.5
  },
  {
    id: '8',
    name: 'Carrot Cake',
    description: 'Moist carrot cake with cream cheese frosting and walnuts',
    category: 'desserts',
    is_featured: false,
    is_hidden: false,
    image_url: 'https://images.pexels.com/photos/140831/pexels-photo-140831.jpeg?auto=compress&cs=tinysrgb&w=400',
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z',
    price_history: generatePriceHistory(345),
    current_price: 345,
    price_change: -8,
    price_change_percent: -2.3
  },
  {
    id: '9',
    name: 'Tomato Soup',
    description: 'Rich tomato soup with fresh basil',
    category: 'soups',
    is_featured: true,
    is_hidden: false,
    image_url: 'https://images.pexels.com/photos/539451/pexels-photo-539451.jpeg?auto=compress&cs=tinysrgb&w=400',
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z',
    price_history: generatePriceHistory(320),
    current_price: 320,
    price_change: 12,
    price_change_percent: 3.9
  },
  {
    id: '10',
    name: 'Chocolate Brownie',
    description: 'Fudgy chocolate brownie with walnuts',
    category: 'desserts',
    is_featured: true,
    is_hidden: false,
    image_url: 'https://images.pexels.com/photos/45202/brownie-dessert-cake-sweet-45202.jpeg?auto=compress&cs=tinysrgb&w=400',
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z',
    price_history: generatePriceHistory(275),
    current_price: 275,
    price_change: -3,
    price_change_percent: -1.1
  }
];

// Bitcoin data generation
const generateBitcoinData = () => {
  const basePrice = 45000; // Base Bitcoin price in GBP
  return generateFinancialData(basePrice, 0.05, 0.002); // Higher volatility for Bitcoin
};

export interface MockFinancialData {
  name: string;
  symbol: string;
  current: number;
  change: number;
  changePercent: number;
  data: { date: string; value: number }[];
}

const generateFinancialData = (baseValue: number, volatility: number = 0.02, trend: number = 0.001) => {
  const data = [];
  let currentValue = baseValue;
  
  for (let i = 29; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    
    // Random walk with slight trend
    const change = (Math.random() - 0.5) * volatility * currentValue + trend * currentValue;
    currentValue += change;
    
    data.push({
      date: date.toISOString().split('T')[0],
      value: Math.round(currentValue * 100) / 100
    });
  }
  return data;
};

export const mockFinancialData: MockFinancialData[] = [
  {
    name: 'UK RPI Inflation',
    symbol: 'UK-RPI',
    current: 4.2,
    change: 0.1,
    changePercent: 2.38,
    data: generateFinancialData(4.2, 0.01, 0.001),
    description: 'UK Retail Price Index - measures inflation in the cost of goods and services',
    source: 'ONS',
    sourceUrl: import.meta.env.VITE_UK_RPI_URL || 'https://www.ons.gov.uk/economy/inflationandpriceindices'
  },
  {
    name: 'Gold Price (GBP/oz)',
    symbol: 'XAU-GBP',
    current: 1654.32,
    change: -12.45,
    changePercent: -0.75,
    data: generateFinancialData(1654.32, 0.03, -0.001),
    description: 'Gold price per ounce in British Pounds - precious metals benchmark',
    source: 'London Bullion Market',
    sourceUrl: import.meta.env.VITE_GOLD_URL || 'https://uk.finance.yahoo.com/quote/GC%3DF/'
  },
  {
    name: 'FTSE 100',
    symbol: 'UKX',
    current: 7892.15,
    change: 45.20,
    changePercent: 0.58,
    data: generateFinancialData(7892.15, 0.015, 0.002),
    description: 'FTSE 100 Index - tracks the 100 largest UK companies by market cap',
    source: 'London Stock Exchange',
    sourceUrl: import.meta.env.VITE_FTSE100_URL || 'https://uk.finance.yahoo.com/quote/%5EFTSE/'
  },
  {
    name: 'S&P 500',
    symbol: 'SPX',
    current: 4567.89,
    change: -23.12,
    changePercent: -0.50,
    data: generateFinancialData(4567.89, 0.018, 0.001),
    description: 'S&P 500 Index - tracks 500 largest US companies by market cap',
    source: 'S&P Dow Jones Indices',
    sourceUrl: import.meta.env.VITE_SP500_URL || 'https://uk.finance.yahoo.com/quote/%5EGSPC/'
  },
  {
    name: 'GBP/USD',
    symbol: 'GBPUSD',
    current: 1.2845,
    change: 0.0023,
    changePercent: 0.18,
    data: generateFinancialData(1.2845, 0.008, 0.0001),
    description: 'British Pound to US Dollar exchange rate',
    source: 'Bank of England',
    sourceUrl: import.meta.env.VITE_GBPUSD_URL || 'https://uk.finance.yahoo.com/quote/GBPUSD%3DX/'
  },
  {
    name: 'UK House Prices (Index)',
    symbol: 'UK-HPI',
    current: 145.7,
    change: 0.8,
    changePercent: 0.55,
    data: generateFinancialData(145.7, 0.005, 0.002),
    description: 'UK House Price Index - tracks residential property values',
    source: 'HM Land Registry',
    sourceUrl: import.meta.env.VITE_UK_HPI_URL || 'https://landregistry.data.gov.uk/'
  },
  {
    name: 'Bitcoin Price (GBP)',
    symbol: 'BTC-GBP',
    current: 45234.67,
    change: -1234.56,
    changePercent: -2.66,
    data: generateBitcoinData(),
    description: 'Bitcoin price in British Pounds - leading cryptocurrency',
    source: 'CoinGecko',
    sourceUrl: import.meta.env.VITE_BITCOIN_URL || 'https://uk.finance.yahoo.com/quote/BTC-GBP/'
  }
];