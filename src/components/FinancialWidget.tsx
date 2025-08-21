import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import type { FinancialData } from '../hooks/useFinancialData';

interface FinancialWidgetProps {
  data: FinancialData;
  className?: string;
}

export function FinancialWidget({ data, className = '' }: FinancialWidgetProps) {
  const getTrendIcon = () => {
    if (data.change > 0) return <TrendingUp className="w-4 h-4" />;
    if (data.change < 0) return <TrendingDown className="w-4 h-4" />;
    return <Minus className="w-4 h-4" />;
  };

  const getTrendColor = () => {
    if (data.change > 0) return 'text-green-600 bg-green-50';
    if (data.change < 0) return 'text-red-600 bg-red-50';
    return 'text-gray-600 bg-gray-50';
  };

  const formatValue = (value: number) => {
    if (data.symbol === 'GBPUSD') return value.toFixed(4);
    if (data.symbol === 'UK-RPI') return `${value}%`;
    if (data.symbol === 'XAU-GBP') return `£${value.toLocaleString()}`;
    return value.toLocaleString();
  };

  return (
    <div className={`bg-white rounded-lg shadow-md p-4 ${className}`}>
      <div className="flex items-start justify-between mb-3">
        <div>
          <h4 className="font-semibold text-gray-900 text-sm">{data.name}</h4>
          <p className="text-xs text-gray-500">{data.symbol}</p>
        </div>
      </div>
      
      <div className="flex items-center justify-between">
        <div className="text-lg font-bold text-gray-900">
          {formatValue(data.current)}
        </div>
        
        <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${getTrendColor()}`}>
          {getTrendIcon()}
          <span>
            {data.change > 0 ? '+' : ''}
            {formatValue(Math.abs(data.change))}
          </span>
          <span>
            ({data.changePercent > 0 ? '+' : ''}
            {data.changePercent.toFixed(2)}%)
          </span>
        </div>
      </div>
    </div>
  );
}