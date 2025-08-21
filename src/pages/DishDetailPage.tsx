import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Database, Wifi, Calendar } from 'lucide-react';
import { useDishes } from '../hooks/useDishes';
import { useFinancialData } from '../hooks/useFinancialData';
import { AdvancedPriceChart } from '../components/AdvancedPriceChart';
import { MarketComparisonFilter } from '../components/MarketComparisonFilter';
import { CategoryIcon, getCategoryColor } from '../utils/categoryIcons';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { ErrorMessage } from '../components/ErrorMessage';
import { format, subDays, subWeeks, subMonths } from 'date-fns';

export function DishDetailPage() {
  const { dishId } = useParams<{ dishId: string }>();
  const { dishes, loading: dishesLoading, error: dishesError, fetchDishes } = useDishes();
  const { financialData, loading: financialLoading, error: financialError, refetch: refetchFinancial } = useFinancialData();
  const [timeFilter, setTimeFilter] = useState<'week' | 'month' | 'year'>('month');
  const [visibleCharts, setVisibleCharts] = useState<Record<string, boolean>>({
    'UK-RPI': true,
    'XAU-GBP': false,
    'UKX': false,
    'SPX': false,
    'GBPUSD': false,
    'UK-HPI': false,
    'BTC-GBP': false
  });

  const getSourceInfo = (symbol: string) => {
    const sources: Record<string, { source: string; url: string; description: string }> = {
      'UK-RPI': {
        source: 'ONS',
        url: import.meta.env.VITE_UK_RPI_URL || 'https://www.ons.gov.uk/economy/inflationandpriceindices',
        description: 'UK Retail Price Index - measures inflation in the cost of goods and services'
      },
      'XAU-GBP': {
        source: 'London Bullion Market',
        url: import.meta.env.VITE_GOLD_URL || 'https://uk.finance.yahoo.com/quote/GC%3DF/',
        description: 'Gold price per ounce in British Pounds'
      },
      'UKX': {
        source: 'London Stock Exchange',
        url: import.meta.env.VITE_FTSE100_URL || 'https://uk.finance.yahoo.com/quote/%5EFTSE/',
        description: 'FTSE 100 Index - tracks the 100 largest UK companies'
      },
      'SPX': {
        source: 'S&P Dow Jones Indices',
        url: import.meta.env.VITE_SP500_URL || 'https://uk.finance.yahoo.com/quote/%5EGSPC/',
        description: 'S&P 500 Index - tracks 500 largest US companies'
      },
      'GBPUSD': {
        source: 'Bank of England',
        url: import.meta.env.VITE_GBPUSD_URL || 'https://uk.finance.yahoo.com/quote/GBPUSD%3DX/',
        description: 'British Pound to US Dollar exchange rate'
      },
      'UK-HPI': {
        source: 'HM Land Registry',
        url: import.meta.env.VITE_UK_HPI_URL || 'https://landregistry.data.gov.uk/',
        description: 'UK House Price Index - tracks residential property values'
      },
      'BTC-GBP': {
        source: 'CoinGecko',
        url: import.meta.env.VITE_BITCOIN_URL || 'https://uk.finance.yahoo.com/quote/BTC-GBP/',
        description: 'Bitcoin price in British Pounds'
      }
    };
    return sources[symbol] || { source: 'Unknown', url: '#', description: 'Financial indicator' };
  };
  const dish = dishes.find(d => d.id === dishId);
  const USE_MOCK_DATA = import.meta.env.VITE_USE_MOCK_DATA === 'true';

  const getFilteredData = (priceHistory: any[]) => {
    const now = new Date();
    let cutoffDate: Date;
    
    switch (timeFilter) {
      case 'week':
        cutoffDate = subWeeks(now, 1);
        break;
      case 'month':
        cutoffDate = subMonths(now, 1);
        break;
      case 'year':
        cutoffDate = subMonths(now, 12);
        break;
      default:
        cutoffDate = subMonths(now, 1);
    }

    return priceHistory.filter(item => new Date(item.date) >= cutoffDate);
  };

  const toggleChart = (symbol: string) => {
    setVisibleCharts(prev => ({
      ...prev,
      [symbol]: !prev[symbol]
    }));
  };

  if (dishesLoading && dishes.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <LoadingSpinner message="Loading dish details..." size="lg" />
      </div>
    );
  }

  if (dishesError && dishes.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full">
          <ErrorMessage
            title="Failed to Load Dish Data"
            message={dishesError}
            onRetry={fetchDishes}
          />
        </div>
      </div>
    );
  }

  if (!dish && !dishesLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Dish not found</h1>
          <Link to="/" className="text-blue-600 hover:text-blue-800">
            Return to home
          </Link>
        </div>
      </div>
    );
  }

  const currentPrice = dish.current_price || 0;
  const priceChange = dish.price_change || 0;
  const priceChangePercent = dish.price_change_percent || 0;

  // Prepare overlay data for selected comparisons
  const overlayData = financialData
    .filter(data => visibleCharts[data.symbol])
    .map(data => ({
      symbol: data.symbol,
      name: data.name,
      data: data.data,
      color: '#10b981'
    }));

  const sources = overlayData.map(overlay => ({
    symbol: overlay.symbol,
    name: overlay.name,
    ...getSourceInfo(overlay.symbol)
  }));
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-red-900 via-red-800 to-red-900 text-white shadow-lg" style={{ background: 'linear-gradient(135deg, rgb(127, 29, 29) 0%, rgb(159, 27, 50) 50%, rgb(127, 29, 29) 100%)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center py-6">
            <Link to="/" className="text-red-300 hover:text-red-200 mr-4">
              <ArrowLeft className="w-6 h-6" />
            </Link>
            <div className="flex-1">
              <div className="flex items-center space-x-3 mb-2">
                <div className={`p-2 rounded-full ${getCategoryColor(dish.category).replace('text-', 'text-white bg-').replace('bg-', 'bg-opacity-20 bg-')}`}>
                  <CategoryIcon category={dish.category} className="w-5 h-5 text-white" />
                </div>
                <h1 className="text-3xl font-bold text-white">{dish.name}</h1>
              </div>
              <p className="text-lg text-gray-300 mt-1">{dish.description}</p>
              
              {/* Status Indicator */}
              <div className="mt-2">
                <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs ${
                  USE_MOCK_DATA 
                    ? 'bg-yellow-100 text-yellow-800' 
                    : 'bg-green-100 text-green-800'
                }`}>
                  {USE_MOCK_DATA ? (
                    <>
                      <Database className="w-3 h-3 mr-1" />
                      Demo Data
                    </>
                  ) : (
                    <>
                      <Wifi className="w-3 h-3 mr-1" />
                      Live Data
                    </>
                  )}
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-white">
                £{(currentPrice / 100).toFixed(2)}
              </div>
              <div className={`text-sm ${
                priceChange >= 0 ? 'text-red-400' : 'text-green-400'
              }`}>
                {priceChange >= 0 ? '+' : ''}
                £{(Math.abs(priceChange) / 100).toFixed(2)} ({priceChangePercent >= 0 ? '+' : ''}
                {priceChangePercent.toFixed(1)}%)
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Error Messages */}
        {(dishesError || financialError) && (
          <div className="mb-6 space-y-4">
            {dishesError && (
              <ErrorMessage
                title="Dish Data Warning"
                message={dishesError}
                onRetry={fetchDishes}
              />
            )}
            {financialError && (
              <ErrorMessage
                title="Financial Data Warning"
                message={financialError}
                onRetry={refetchFinancial}
              />
            )}
          </div>
        )}

        {/* Time Filter */}
        <div className="mb-6 flex justify-end">
          <div className="inline-flex rounded-md shadow-sm">
            {(['week', 'month', 'year'] as const).map((period) => (
              <button
                key={period}
                onClick={() => setTimeFilter(period)}
                className={`px-4 py-2 text-sm font-medium border ${
                  timeFilter === period
                    ? 'bg-red-700 border-red-700 text-white'
                    : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                } ${
                  period === 'week' ? 'rounded-l-md' : period === 'year' ? 'rounded-r-md' : ''
                }`}
              >
                <Calendar className="w-3 h-3 mr-1" />
                {period.charAt(0).toUpperCase() + period.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Market Comparison Filter */}
        <div className="mb-6">
          <MarketComparisonFilter
            financialData={financialData}
            visibleCharts={visibleCharts}
            onToggle={toggleChart}
            loading={financialLoading}
          />
        </div>

        {/* Advanced Price Chart with Overlays */}
        <div className="mb-8">
          <AdvancedPriceChart
            data={getFilteredData(dish.price_history).map(item => ({
              date: item.date,
              price: item.price
            }))}
            title={`${dish.name} Price History`}
            overlayData={overlayData}
            sources={sources}
            height={400}
          />
        </div>
      </div>
    </div>
  );
}