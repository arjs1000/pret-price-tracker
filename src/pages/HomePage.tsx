import React, { useState } from 'react';
import { Calendar, Database, Wifi, List, Eye } from 'lucide-react';
import { useDishes } from '../hooks/useDishes';
import { useFinancialData } from '../hooks/useFinancialData';
import { DishListItem } from '../components/DishListItem';
import { MarketComparisonSection } from '../components/MarketComparisonSection';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { ErrorMessage } from '../components/ErrorMessage';

export function HomePage() {
  const { dishes, loading: dishesLoading, error: dishesError, fetchDishes } = useDishes();
  const { financialData, loading: financialLoading, error: financialError, refetch: refetchFinancial } = useFinancialData();
  const [showAllDishes, setShowAllDishes] = useState(false);

  const USE_MOCK_DATA = import.meta.env.VITE_USE_MOCK_DATA === 'true';

  const featuredDishes = dishes.filter(dish => dish.is_featured && !dish.is_hidden);
  const allVisibleDishes = dishes.filter(dish => !dish.is_hidden);
  const displayedDishes = showAllDishes ? allVisibleDishes : featuredDishes;

  if (dishesLoading && dishes.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <LoadingSpinner message="Loading Pret price data..." size="lg" />
      </div>
    );
  }

  if (dishesError && dishes.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full">
          <ErrorMessage
            title="Failed to Load Data"
            message={dishesError}
            onRetry={fetchDishes}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-red-50 via-red-100 to-red-200 text-gray-900 border-b border-red-200" style={{ background: 'linear-gradient(135deg, rgb(254, 242, 242) 0%, rgb(254, 226, 226) 30%, rgb(252, 165, 165) 70%, rgb(239, 68, 68) 100%)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-4">
              Pret a Manger Price Tracker - London
            </h1>
            <p className="text-xl text-red-800 mb-8">
              Track your favorite dishes like financial instruments
            </p>
            
            {/* Status Indicator */}
            <div className="flex items-center justify-center mb-6">
              <div className={`flex items-center px-3 py-1 rounded-full text-sm ${
                USE_MOCK_DATA 
                  ? 'bg-yellow-200 text-yellow-900 border border-yellow-300' 
                  : 'bg-green-200 text-green-900 border border-green-300'
              }`}>
                {USE_MOCK_DATA ? (
                  <>
                    <Database className="w-4 h-4 mr-1" />
                    Demo Mode - Using Mock Data
                  </>
                ) : (
                  <>
                    <Wifi className="w-4 h-4 mr-1" />
                    Live Data Connected
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Error Messages */}
        {dishesError && dishes.length > 0 && (
          <div className="mb-6">
            <ErrorMessage
              title="Data Warning"
              message={`${dishesError} - Showing cached data.`}
              onRetry={fetchDishes}
              showRetry={true}
            />
          </div>
        )}

        {/* Dishes List */}
        <section className="bg-white rounded-lg shadow-lg border border-gray-200">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center">
              <List className="w-6 h-6 text-red-700 mr-2" />
              <h2 className="text-2xl font-bold text-gray-900">
                {showAllDishes ? 'All Menu Items' : 'Featured Items'}
              </h2>
              <span className="ml-3 text-sm text-gray-500">
                ({displayedDishes.length} items)
              </span>
            </div>
            
            <button
              onClick={() => setShowAllDishes(!showAllDishes)}
              className="inline-flex items-center px-4 py-2 text-sm font-medium text-red-700 bg-red-50 rounded-md hover:bg-red-100 transition-colors"
            >
              <Eye className="w-4 h-4 mr-1" />
              {showAllDishes ? 'Show Featured Only' : 'Show All Items'}
            </button>
          </div>
          
          {/* Table Header */}
          <div className="bg-gray-50 border border-gray-200 rounded-t-lg">
            <div className="px-6 py-3">
              <div className="flex items-center justify-between text-xs font-medium text-gray-500 uppercase tracking-wider">
                <div className="flex items-center space-x-4 flex-1">
                  <div className="w-8">#</div>
                  <div className="flex-1">Name</div>
                </div>
                <div className="w-24 text-right">Price</div>
                <div className="w-24 text-right">24h %</div>
                <div className="w-20 text-center">Last 7 Days</div>
                <div className="w-24 text-right">Action</div>
              </div>
            </div>
          </div>
          
          {/* Dishes List */}
          <div className="bg-white border-l border-r border-b border-gray-200 rounded-b-lg">
            {displayedDishes.map((dish, index) => (
              <DishListItem 
                key={dish.id} 
                dish={dish} 
                rank={index + 1}
              />
            ))}
          </div>
        </section>
      </div>
      
      {/* Market Comparisons Section */}
      <MarketComparisonSection
        financialData={financialData}
        loading={financialLoading}
        error={financialError}
        featuredDish={featuredDishes[0]}
        onRetry={refetchFinancial}
      />
    </div>
  );
}