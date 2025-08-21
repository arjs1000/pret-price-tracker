# Pret a Manger Price Tracker

A sophisticated financial market-style tracker for Pret a Manger dish prices in London. Built with React, TypeScript, and Supabase, featuring real-time price tracking, market comparisons, and an admin portal for price management.

## 🚀 Features

### Core Functionality
- **CoinGecko-style UI** with list views and mini charts
- **Real-time price tracking** with historical data visualization
- **Market comparisons** with UK inflation, gold prices, FTSE100, S&P500, GBP/USD, and UK housing
- **Admin portal** for dish management and daily price updates
- **Category-based organization** with custom icons
- **Interactive charts** with overlay comparisons
- **Responsive design** optimized for all devices

### Technical Features
- **Mock data system** for development and testing
- **Error handling** with graceful fallbacks
- **Loading states** with branded spinners
- **Environment configuration** with feature flags
- **Database migrations** with Supabase
- **TypeScript** for type safety
- **Tailwind CSS** for styling

## 🛠️ Setup & Configuration

### Prerequisites
- Node.js 18+ and npm
- Supabase account (optional - works with mock data)

### Installation

1. **Clone and install dependencies:**
```bash
git clone <repository-url>
cd pret-price-tracker
npm install
```

2. **Configure environment variables:**
```bash
cp .env.example .env
```

3. **Edit `.env` file with your configuration:**
```env
# Database Configuration
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key

# Application Configuration
VITE_USE_MOCK_DATA=true  # Set to false for live data
VITE_MOCK_LOADING_DELAY=1000

# Feature Flags
VITE_ENABLE_ADMIN_PORTAL=true
VITE_ENABLE_FINANCIAL_COMPARISONS=true
VITE_DEBUG_MODE=false

# Financial Data API (Optional)
VITE_FINANCIAL_API_KEY=your_api_key
VITE_FINANCIAL_API_URL=https://api.example.com
```

4. **Start development server:**
```bash
npm run dev
```

## 📊 Database Schema

### Tables

#### `dishes`
Stores menu items with categorization and visibility settings.

```sql
CREATE TABLE dishes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  description text,
  category text DEFAULT 'snacks',  -- drinks, wraps, sandwiches, soups, salads, desserts, snacks
  is_featured boolean DEFAULT false,
  is_hidden boolean DEFAULT false,
  image_url text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);
```

#### `price_history`
Tracks daily price changes for each dish.

```sql
CREATE TABLE price_history (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  dish_id uuid REFERENCES dishes(id) ON DELETE CASCADE,
  price numeric NOT NULL,  -- stored in pence (e.g., 450 = £4.50)
  date date NOT NULL DEFAULT CURRENT_DATE,
  created_at timestamptz DEFAULT now(),
  created_by uuid REFERENCES auth.users(id),
  UNIQUE(dish_id, date)  -- One price per dish per day
);
```

### Categories & Icons

The system supports the following categories with corresponding Lucide React icons:

| Category | Icon | Description |
|----------|------|-------------|
| `drinks` | Coffee | Hot and cold beverages |
| `wraps` | Wrap | Tortilla wraps and similar |
| `sandwiches` | Sandwich | Baguettes, sandwiches, rolls |
| `soups` | Soup | Hot soups and broths |
| `salads` | Salad | Fresh salads and bowls |
| `desserts` | Cookie | Cakes, pastries, sweet treats |
| `snacks` | Apple | Light meals, breakfast items |

## 📊 **Real Financial Data Integration**

### **Free UK Data Sources**
The application supports real-time financial data from these free UK sources:

#### **Available via Yahoo Finance API (Free)**
- **FTSE 100** (`%5EFTSE`) - UK stock market index
- **S&P 500** (`%5EGSPC`) - US stock market index  
- **Gold Price** (`GC=F`) - Gold futures in USD (converted to GBP)
- **GBP/USD** (`GBPUSD=X`) - Currency exchange rate
- **Bitcoin** (`BTC-GBP`) - Bitcoin price in British Pounds

#### **UK Government APIs (Free)**
- **UK RPI Inflation** - ONS (Office for National Statistics) API
- **UK House Prices** - HM Land Registry API (requires implementation)

### **Real-Time Data Configuration**
```env
# Enable real financial data (keeps Pret data as mock)
VITE_USE_REAL_FINANCIAL_DATA=true

# Update interval in milliseconds (5 minutes = 300000)
VITE_FINANCIAL_UPDATE_INTERVAL=300000

# Optional: Alpha Vantage API key for additional data
VITE_ALPHA_VANTAGE_API_KEY=your_api_key_here
```

### **Data Update Frequency**
- **Yahoo Finance**: Real-time during market hours, 15-20 minute delay
- **ONS Inflation**: Monthly updates (official government data)
- **Currency Rates**: Real-time updates
- **Cryptocurrency**: Real-time updates

### **API Rate Limits**
- **Yahoo Finance**: No official limits, but use responsibly
- **ONS API**: No rate limits for public data
- **Alpha Vantage**: 5 calls/minute (free tier)

## 🔧 Configuration Options

### Environment Variables

#### Core Settings
- `VITE_USE_MOCK_DATA`: Enable/disable mock data mode
- `VITE_MOCK_LOADING_DELAY`: Simulated loading delay in milliseconds
- `VITE_DEBUG_MODE`: Enable debug logging

#### Database
- `VITE_SUPABASE_URL`: Your Supabase project URL
- `VITE_SUPABASE_ANON_KEY`: Your Supabase anonymous key

#### Features
- `VITE_ENABLE_ADMIN_PORTAL`: Show/hide admin functionality
- `VITE_ENABLE_FINANCIAL_COMPARISONS`: Enable market comparison features

#### External APIs
- `VITE_FINANCIAL_API_KEY`: API key for financial data
- `VITE_FINANCIAL_API_URL`: Financial data API endpoint

### Mock Data

When `VITE_USE_MOCK_DATA=true`, the application uses realistic mock data including:

- **8+ sample dishes** across all categories
- **30 days of price history** with realistic variations
- **6 financial indicators** with market-like movements
- **Proper price change calculations** and trends

## 🎨 UI Components

### Key Components

#### `DishListItem`
CoinGecko-style list item with:
- Category icon and color coding
- Mini price chart (last 7 days)
- Price change indicators
- "Full Chart" button

#### `AdvancedPriceChart`
Professional chart with:
- Burgundy color scheme (`rgb(159, 27, 50)`)
- Overlay support for market comparisons
- Interactive tooltips
- Responsive design

#### `MarketComparisonFilter`
Horizontal filter panel for toggling market overlays:
- Toggle buttons for each financial indicator
- Visual feedback for active comparisons
- Loading states

#### `MarketComparisonSection`
Dedicated section for financial market data:
- Dark theme with professional styling
- Real-time indicators
- Trend visualizations

## 🔐 Admin Portal

### Authentication
- Supabase Auth integration
- Email/password authentication
- Protected routes

### Features
- **Dish Management**: Add, edit, hide/show dishes
- **Price Updates**: Daily price entry with date selection
- **Featured Items**: Toggle featured status
- **Category Management**: Assign dishes to categories

### Access
Navigate to `/admin` when `VITE_ENABLE_ADMIN_PORTAL=true`

## 📈 Market Comparisons

### Supported Indicators
1. **UK RPI Inflation** - Retail Price Index
2. **Gold Price (GBP/oz)** - Precious metals
3. **FTSE 100** - UK stock market
4. **S&P 500** - US stock market
5. **GBP/USD** - Currency exchange
6. **UK House Prices** - Property market index

### Chart Overlays
- Toggle individual indicators on/off
- Normalized scaling for comparison
- Color-coded trend lines
- Interactive tooltips with proper formatting

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Environment Setup
1. Set `VITE_USE_MOCK_DATA=false`
2. Configure Supabase credentials
3. Set up financial data API (optional)
4. Run database migrations

### Database Migration
```sql
-- Run the migration files in order:
-- 1. supabase/migrations/20250821175828_noisy_meadow.sql
-- 2. supabase/migrations/update_categories_and_schema.sql
```

## 🔍 Development

### Project Structure
```
src/
├── components/          # Reusable UI components
├── pages/              # Route components
├── hooks/              # Custom React hooks
├── utils/              # Utility functions
├── data/               # Mock data and types
└── lib/                # External service configs

supabase/
└── migrations/         # Database schema files
```

### Key Files
- `src/hooks/useDishes.ts` - Dish data management
- `src/hooks/useFinancialData.ts` - Market data integration
- `src/utils/categoryIcons.tsx` - Category icon mapping
- `src/data/mockData.ts` - Mock data generation

## 🤝 Contributing

### Adding New Categories
1. Update `categoryIcons.tsx` with new icon mapping
2. Add category to database migration
3. Update mock data with examples
4. Test admin portal category selection

### Adding Financial Indicators
1. Extend `FinancialData` interface
2. Add mock data generation
3. Update chart formatting logic
4. Test overlay functionality

### Database Changes
1. Create new migration file
2. Update TypeScript types
3. Test with both mock and live data
4. Update documentation

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For issues and questions:
1. Check the mock data is loading correctly
2. Verify environment variables are set
3. Check browser console for errors
4. Ensure Supabase configuration is correct

---

Built with ❤️ for tracking Pret prices like a financial market!