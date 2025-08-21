# Pret a Manger Price Tracker - Setup & Configuration TODO

## 🚀 **Immediate Setup Steps**

### **1. Environment Configuration**
- [ ] Copy `.env.example` to `.env`
- [ ] Review and customize environment variables:
  ```env
  # Set to false when you want to use real Supabase data
  VITE_USE_MOCK_DATA=true
  
  # Enable real financial data (recommended)
  VITE_USE_REAL_FINANCIAL_DATA=true
  
  # Enable admin portal
  VITE_ENABLE_ADMIN_PORTAL=true
  ```

### **2. Supabase Database Setup**

#### **Create Supabase Project**
- [ ] Go to [supabase.com](https://supabase.com) and create account
- [ ] Create new project
- [ ] Note down your project URL and anon key
- [ ] Update `.env` with your credentials:
  ```env
  VITE_SUPABASE_URL=https://your-project.supabase.co
  VITE_SUPABASE_ANON_KEY=your-anon-key-here
  ```

#### **Run Database Migrations**
- [ ] In Supabase Dashboard, go to SQL Editor
- [ ] Run the migration files in order:
  1. `supabase/migrations/20250821175828_noisy_meadow.sql`
  2. `supabase/migrations/20250821181649_wispy_grove.sql`
  3. `supabase/migrations/update_categories_and_schema.sql`

#### **Set Up Authentication**
- [ ] In Supabase Dashboard → Authentication → Settings
- [ ] Disable email confirmation (for easier testing):
  - Set "Enable email confirmations" to OFF
- [ ] Create admin user:
  - Go to Authentication → Users
  - Click "Add user"
  - Enter email/password for admin access

### **3. External Data Sources (Optional)**

#### **Financial Data APIs**
- [ ] **Alpha Vantage** (optional, for additional data):
  - Get free API key from [alphavantage.co](https://www.alphavantage.co/support/#api-key)
  - Add to `.env`: `VITE_ALPHA_VANTAGE_API_KEY=your_key`

#### **External Chart Links**
- [ ] Update `.env` with Yahoo Finance URLs (already configured):
  ```env
  VITE_FTSE100_URL=https://uk.finance.yahoo.com/quote/%5EFTSE/
  VITE_SP500_URL=https://uk.finance.yahoo.com/quote/%5EGSPC/
  VITE_GOLD_URL=https://uk.finance.yahoo.com/quote/GC%3DF/
  VITE_GBPUSD_URL=https://uk.finance.yahoo.com/quote/GBPUSD%3DX/
  VITE_BITCOIN_URL=https://uk.finance.yahoo.com/quote/BTC-GBP/
  VITE_UK_RPI_URL=https://www.ons.gov.uk/economy/inflationandpriceindices
  VITE_UK_HPI_URL=https://landregistry.data.gov.uk/
  ```

## 🔧 **Configuration Options**

### **Feature Flags**
- [ ] `VITE_USE_MOCK_DATA` - Toggle between mock and real Pret data
- [ ] `VITE_USE_REAL_FINANCIAL_DATA` - Enable real financial market data
- [ ] `VITE_ENABLE_ADMIN_PORTAL` - Show/hide admin functionality
- [ ] `VITE_ENABLE_FINANCIAL_COMPARISONS` - Enable market comparison features

### **Performance Settings**
- [ ] `VITE_MOCK_LOADING_DELAY` - Simulate loading delays (development)
- [ ] `VITE_FINANCIAL_UPDATE_INTERVAL` - How often to refresh financial data (ms)

## 📊 **Database Schema Understanding**

### **Tables Structure**

#### **`dishes` Table**
```sql
- id (uuid, primary key)
- name (text, unique) - Dish name
- description (text) - Optional description
- category (text) - drinks, wraps, sandwiches, soups, salads, desserts, snacks
- is_featured (boolean) - Show in featured list
- is_hidden (boolean) - Hide from public view
- image_url (text) - Optional Pexels image URL
- created_at, updated_at (timestamps)
```

#### **`price_history` Table**
```sql
- id (uuid, primary key)
- dish_id (uuid, foreign key to dishes)
- price (numeric) - Price in pence (450 = £4.50)
- date (date) - Price date
- created_at (timestamp)
- created_by (uuid, foreign key to auth.users)
- UNIQUE constraint on (dish_id, date) - One price per dish per day
```

### **Categories & Icons**
- `drinks` → Coffee icon
- `wraps` → Taco icon  
- `sandwiches` → Sandwich icon
- `soups` → Soup icon
- `salads` → Salad icon
- `desserts` → Cookie icon
- `snacks` → Apple icon

## 🎯 **Testing & Validation**

### **Mock Data Testing**
- [ ] Set `VITE_USE_MOCK_DATA=true`
- [ ] Verify all dishes load with price history
- [ ] Test financial comparisons work
- [ ] Check responsive design on mobile/desktop

### **Real Data Testing**
- [ ] Set `VITE_USE_MOCK_DATA=false`
- [ ] Verify Supabase connection works
- [ ] Test admin login functionality
- [ ] Add sample dishes via admin portal
- [ ] Add price history for dishes

### **Financial Data Testing**
- [ ] Set `VITE_USE_REAL_FINANCIAL_DATA=true`
- [ ] Verify financial indicators load
- [ ] Test chart overlays work
- [ ] Check external links open correctly

## 🚀 **Going Live**

### **Production Configuration**
- [ ] Set `VITE_USE_MOCK_DATA=false`
- [ ] Set `VITE_USE_REAL_FINANCIAL_DATA=true`
- [ ] Configure Supabase RLS policies for security
- [ ] Set up regular price updates (manual or automated)

### **Content Management**
- [ ] Add all Pret dishes via admin portal
- [ ] Set featured dishes for homepage
- [ ] Add daily price updates
- [ ] Configure categories properly

### **Monitoring**
- [ ] Monitor API rate limits (Yahoo Finance)
- [ ] Check Supabase usage quotas
- [ ] Set up error monitoring
- [ ] Monitor financial data accuracy

## 🔄 **Extending Functionality**

### **Adding New Categories**
1. Update `src/utils/categoryIcons.tsx`
2. Add new icon mapping
3. Update database migration
4. Test admin portal category selection

### **Adding New Financial Indicators**
1. Extend `FinancialData` interface
2. Add to `financialDataService.ts`
3. Update mock data
4. Add color mapping in chart components
5. Test overlay functionality

### **Adding New Dish Fields**
1. Create new database migration
2. Update TypeScript interfaces
3. Update admin forms
4. Test data entry and display

## ⚠️ **Important Notes**

- **Mock data** is only for Pret dishes - financial data uses real APIs when enabled
- **Price storage** is in pence (multiply by 100 when storing)
- **RLS policies** are enabled - ensure proper authentication
- **One price per dish per day** - constraint prevents duplicates
- **External links** require proper URLs in environment variables
- **CORS issues** may require proxy for some financial APIs

## 🆘 **Troubleshooting**

### **Common Issues**
- **"Invalid URL" error**: Check Supabase URL format in `.env`
- **No data loading**: Verify `VITE_USE_MOCK_DATA` setting
- **Admin login fails**: Check Supabase auth configuration
- **Charts not loading**: Verify financial data API settings
- **External links broken**: Update URLs in `.env` file

### **Debug Mode**
- [ ] Set `VITE_DEBUG_MODE=true` for detailed logging
- [ ] Check browser console for errors
- [ ] Verify network requests in DevTools