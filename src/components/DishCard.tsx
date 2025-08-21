import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { DishWithPrices } from '../hooks/useDishes';

interface DishCardProps {
  dish: DishWithPrices;
}

export function DishCard({ dish }: DishCardProps) {
  const currentPrice = dish.current_price || 0;
  const priceChange = dish.price_change || 0;
  const priceChangePercent = dish.price_change_percent || 0;

  const getTrendIcon = () => {
    if (priceChange > 0) return <TrendingUp className="w-4 h-4" />;
    if (priceChange < 0) return <TrendingDown className="w-4 h-4" />;
    return <Minus className="w-4 h-4" />;
  };

  const getTrendColor = () => {
    if (priceChange > 0) return 'text-red-600 bg-red-50';
    if (priceChange < 0) return 'text-green-600 bg-green-50';
    return 'text-gray-600 bg-gray-50';
  };

  return (
    <Link to={`/dish/${dish.id}`} className="block">
      <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-1">
              {dish.name}
            </h3>
            <p className="text-sm text-gray-600 mb-2">{dish.description}</p>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
              {dish.category}
            </span>
          </div>
          {dish.is_featured && (
            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
              Featured
            </span>
          )}
        </div>
        
        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold text-gray-900">
            £{(currentPrice / 100).toFixed(2)}
          </div>
          
          <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-sm font-medium ${getTrendColor()}`}>
            {getTrendIcon()}
            <span>
              {priceChange > 0 ? '+' : ''}
              £{(Math.abs(priceChange) / 100).toFixed(2)}
            </span>
            <span>
              ({priceChangePercent > 0 ? '+' : ''}
              {priceChangePercent.toFixed(1)}%)
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}