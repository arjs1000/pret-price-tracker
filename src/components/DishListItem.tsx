import React from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, TrendingDown, Minus, ExternalLink } from 'lucide-react';
import { CategoryIcon, getCategoryColor } from '../utils/categoryIcons';
import { MiniChart } from './MiniChart';
import type { DishWithPrices } from '../hooks/useDishes';

interface DishListItemProps {
  dish: DishWithPrices;
  rank: number;
}

export function DishListItem({ dish, rank }: DishListItemProps) {
  const currentPrice = dish.current_price || 0;
  const priceChange = dish.price_change || 0;
  const priceChangePercent = dish.price_change_percent || 0;

  const getTrendIcon = () => {
    if (priceChange > 0) return <TrendingUp className="w-4 h-4" />;
    if (priceChange < 0) return <TrendingDown className="w-4 h-4" />;
    return <Minus className="w-4 h-4" />;
  };

  const getTrendColor = () => {
    if (priceChange > 0) return 'text-red-600';
    if (priceChange < 0) return 'text-green-600';
    return 'text-gray-600';
  };

  const isPositive = priceChange >= 0;

  return (
    <div className="bg-white border-b border-gray-100 hover:bg-gray-50 transition-colors">
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Rank and Name */}
          <div className="flex items-center space-x-4 flex-1 min-w-0">
            <div className="text-sm font-medium text-gray-500 w-8">
              #{rank}
            </div>
            
            <div className="flex items-center space-x-3 min-w-0 flex-1">
              <div className={`p-2 rounded-full ${getCategoryColor(dish.category)}`}>
                <CategoryIcon category={dish.category} className="w-4 h-4" />
              </div>
              
              <div className="min-w-0 flex-1">
                <div className="flex items-center space-x-2">
                  <h3 className="text-sm font-semibold text-gray-900 truncate">
                    {dish.name}
                  </h3>
                  <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800 capitalize">
                    {dish.category}
                  </span>
                </div>
                {dish.description && (
                  <p className="text-xs text-gray-500 truncate mt-0.5">
                    {dish.description}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Price */}
          <div className="text-right min-w-0 flex-shrink-0 w-24">
            <div className="text-sm font-bold text-gray-900">
              £{(currentPrice / 100).toFixed(2)}
            </div>
          </div>

          {/* 24h Change */}
          <div className={`text-right min-w-0 flex-shrink-0 w-24 ${getTrendColor()}`}>
            <div className="flex items-center justify-end space-x-1 text-sm font-medium">
              {getTrendIcon()}
              <span>
                {priceChangePercent > 0 ? '+' : ''}
                {priceChangePercent.toFixed(1)}%
              </span>
            </div>
            <div className="text-xs">
              {priceChange > 0 ? '+' : ''}
              £{(Math.abs(priceChange) / 100).toFixed(2)}
            </div>
          </div>

          {/* Mini Chart */}
          <div className="flex-shrink-0 w-20">
            <MiniChart 
              data={dish.price_history.slice(-7)} 
              isPositive={isPositive}
            />
          </div>

          {/* Full Chart Button */}
          <div className="flex-shrink-0 w-24 text-right">
            <Link
              to={`/dish/${dish.id}`}
              className="inline-flex items-center px-3 py-1.5 text-xs font-medium text-red-700 bg-red-50 rounded-md hover:bg-red-100 transition-colors"
            >
              <ExternalLink className="w-3 h-3 mr-1" />
              Full Chart
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}