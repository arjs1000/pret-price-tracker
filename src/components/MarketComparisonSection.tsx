import React from 'react';
import { TrendingUp, TrendingDown, Minus, BarChart3, Heart } from 'lucide-react';
import { LoadingSpinner } from './LoadingSpinner';
import { ErrorMessage } from './ErrorMessage';
import { AdvancedPriceChart } from './AdvancedPriceChart';
import type { FinancialData } from '../hooks/useFinancialData';

interface MarketComparisonSectionProps {
  financialData: FinancialData[];
  loading: boolean;
  error: string | null;
  onRetry: () => void;
  featuredDish?: any;
}

export function MarketComparisonSection({ 
  financialData, 
  loading, 
  error, 
  onRetry,
  featuredDish
}: MarketComparisonSectionProps) {
  const [selectedComparison, setSelectedComparison] = React.useState<string | null>(null);
  const [timeFilter, setTimeFilter] = React.useState<'week' | 'month' | 'year'>('month');

  const getFilteredData = (priceHistory: any[]) => {
    const now = new Date();
    let cutoffDate: Date;
    
    switch (timeFilter) {
      case 'week':
        cutoffDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        break;
      case 'month':
        cutoffDate = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
        break;
      case 'year':
        cutoffDate = new Date(now.getTime() - 365 * 24 * 60 * 60 * 1000);
        break;
      default:
        cutoffDate = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
    }

    return priceHistory.filter(item => new Date(item.date) >= cutoffDate);
  };

  const getTrendIcon = (change: number) => {
    if (change > 0) return <TrendingUp className="w-4 h-4" />;
    if (change < 0) return <TrendingDown className="w-4 h-4" />;
    return <Minus className="w-4 h-4" />;
  };

  const getTrendColor = (change: number) => {
    if (change > 0) return 'text-green-600 bg-green-50 border-green-200';
    if (change < 0) return 'text-red-600 bg-red-50 border-red-200';
    return 'text-gray-600 bg-gray-50 border-gray-200';
  };

  const formatValue = (data: FinancialData) => {
    if (data.symbol === 'GBPUSD') return `$${data.current.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    if (data.symbol === 'UK-RPI') return `${data.current.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%`;
    if (data.symbol === 'XAU-GBP') return `£${data.current.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    if (data.symbol === 'BTC-GBP') return `£${data.current.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    return `${data.current.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  const formatChange = (data: FinancialData) => {
    const absChange = Math.abs(data.change);
    if (data.symbol === 'GBPUSD') return `$${absChange.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    if (data.symbol === 'UK-RPI') return `${absChange.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%`;
    if (data.symbol === 'XAU-GBP') return `£${absChange.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    if (data.symbol === 'BTC-GBP') return `£${absChange.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    return `${absChange.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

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
        description: 'Gold price per ounce in British Pounds - precious metals benchmark'
      },
      'UKX': {
        source: 'London Stock Exchange',
        url: import.meta.env.VITE_FTSE100_URL || 'https://uk.finance.yahoo.com/quote/%5EFTSE/',
        description: 'FTSE 100 Index - tracks the 100 largest UK companies by market cap'
      },
      'SPX': {
        source: 'S&P Dow Jones Indices',
        url: import.meta.env.VITE_SP500_URL || 'https://uk.finance.yahoo.com/quote/%5EGSPC/',
        description: 'S&P 500 Index - tracks 500 largest US companies by market cap'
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
        description: 'Bitcoin price in British Pounds - leading cryptocurrency'
      }
    };
    return sources[symbol] || { source: 'Unknown', url: '#', description: 'Financial indicator' };
  };
  // Calculate comparative performance against featured dish
  const getComparativeAnalysis = (financialData: FinancialData, featuredDish: any, timeFilter: string) => {
    if (!featuredDish) return null;
    
    const dishChangePercent = featuredDish.price_change_percent || 0;
    const financialChangePercent = financialData.changePercent;
    const difference = financialChangePercent - dishChangePercent;
    
    const timeText = timeFilter === 'week' ? '7d' : timeFilter === 'month' ? '30d' : '1y';
    
    return {
      difference,
      timeText,
      isPositive: difference > 0,
      text: Math.abs(difference) < 0.1 
        ? `Similar to Pret (${timeText})`
        : difference > 0 
          ? `+${Math.abs(difference).toFixed(1)}% vs Pret (${timeText})`
          : `-${Math.abs(difference).toFixed(1)}% vs Pret (${timeText})`
    };
  };

  if (loading && financialData.length === 0) {
    return (
      <section className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <LoadingSpinner message="Loading market data..." size="lg" />
          </div>
        </div>
      </section>
    );
  }

  if (error && financialData.length === 0) {
    return (
      <section className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <ErrorMessage
              title="Market Data Unavailable"
              message={error}
              onRetry={onRetry}
            />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <BarChart3 className="w-8 h-8 text-red-400 mr-3" />
            <h2 className="text-3xl font-bold">Market Overview</h2>
          </div>
          <p className="text-xl text-gray-300">
            Compare Pret prices against key financial indicators
          </p>
          {loading && (
            <p className="text-red-400 mt-2">Updating market data...</p>
          )}
        </div>

        {/* Selected Comparison Chart */}
        {selectedComparison && featuredDish && (
          <div className="mb-6">
            {/* Time Filter for Comparison Chart */}
            <div className="mb-4 flex justify-end">
              <div className="inline-flex rounded-md shadow-sm">
                {(['week', 'month', 'year'] as const).map((period) => (
                  <button
                    key={period}
                    onClick={() => setTimeFilter(period)}
                    className={`px-3 py-1.5 text-xs font-medium border ${
                      timeFilter === period
                        ? 'bg-red-700 border-red-700 text-white'
                        : 'bg-gray-700 border-gray-600 text-gray-300 hover:bg-gray-600'
                    } ${
                      period === 'week' ? 'rounded-l-md' : period === 'year' ? 'rounded-r-md' : ''
                    }`}
                  >
                    {period.charAt(0).toUpperCase() + period.slice(1)}
                  </button>
                ))}
              </div>
            </div>
            
            <AdvancedPriceChart
              data={getFilteredData(featuredDish.price_history).map((item: any) => ({
                date: item.date,
                price: item.price
              }))}
              title={`${featuredDish.name} vs ${financialData.find(d => d.symbol === selectedComparison)?.name}`}
              overlayData={[{
                symbol: selectedComparison,
                name: financialData.find(d => d.symbol === selectedComparison)?.name || '',
                data: financialData.find(d => d.symbol === selectedComparison)?.data || [],
                color: '#10b981'
              }]}
              sources={[{
                symbol: selectedComparison,
                name: financialData.find(d => d.symbol === selectedComparison)?.name || '',
                ...getSourceInfo(selectedComparison)
              }]}
              height={300}
            />
            <div className="text-center mt-4">
              <button
                onClick={() => setSelectedComparison(null)}
                className="text-red-400 hover:text-red-300 text-sm"
              >
                Close Comparison
              </button>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {financialData.map((data) => (
            <div 
              key={data.symbol} 
              className="bg-gray-800 rounded-lg p-4 border border-gray-700 cursor-pointer hover:bg-gray-700 transition-colors"
              onClick={() => setSelectedComparison(selectedComparison === data.symbol ? null : data.symbol)}
              title={getSourceInfo(data.symbol).description}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-1">
                    {data.name}
                  </h3>
                  <p className="text-sm text-gray-400">{data.symbol}</p>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="text-2xl font-bold text-white">
                  {formatValue(data)}
                </div>
                
                <div className={`flex items-center space-x-1 px-3 py-1.5 rounded-full text-sm font-medium border ${getTrendColor(data.change)}`}>
                  {getTrendIcon(data.change)}
                  <span>
                    {data.change > 0 ? '+' : ''}
                    {formatChange(data)}
                  </span>
                  <span>
                    ({data.changePercent > 0 ? '+' : ''}
                    {data.changePercent.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%)
                  </span>
                </div>
              </div>
              
              {/* Comparative Analysis */}
              {featuredDish && (
                <div className="mt-3 pt-3 border-t border-gray-700">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500 font-medium">Pret Comparison</span>
                    {(() => {
                      const analysis = getComparativeAnalysis(data, featuredDish, 'month');
                      return analysis ? (
                        <div className={`flex items-center text-xs font-medium ${
                          analysis.isPositive ? 'text-green-400' : 'text-red-400'
                        }`}>
                          {analysis.isPositive ? (
                            <TrendingUp className="w-3 h-3 mr-1" />
                          ) : (
                            <TrendingDown className="w-3 h-3 mr-1" />
                          )}
                          {analysis.text}
                        </div>
                      ) : null;
                    })()}
                  </div>
                </div>
              )}
              
              {/* Mini trend indicator */}
              <div className="mt-4 h-1 bg-gray-700 rounded-full overflow-hidden">
                <div 
                  className={`h-full transition-all duration-300 ${
                    data.change >= 0 ? 'bg-green-500' : 'bg-red-500'
                  }`}
                  style={{ width: `${Math.min(Math.abs(data.changePercent) * 10, 100)}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="text-center mt-12 pt-8 border-t border-gray-700">
          <p className="text-gray-400 text-sm flex items-center justify-center">
            Developed by Arjun S with <Heart className="w-4 h-4 mx-1 text-red-500" /> by AI
          </p>
        </div>
        {error && financialData.length > 0 && (
          <div className="mt-8 text-center">
            <p className="text-yellow-400 text-sm">
              ⚠️ Some market data may be outdated. Last update failed.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}