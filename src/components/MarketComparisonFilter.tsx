import React from 'react';
import { Switch } from './ui/switch';
import type { FinancialData } from '../hooks/useFinancialData';

interface MarketComparisonFilterProps {
  financialData: FinancialData[];
  visibleCharts: Record<string, boolean>;
  onToggle: (symbol: string) => void;
  loading?: boolean;
}

export function MarketComparisonFilter({ 
  financialData, 
  visibleCharts, 
  onToggle, 
  loading = false 
}: MarketComparisonFilterProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 mb-6">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-gray-900">Market Comparisons</h3>
        {loading && (
          <span className="text-xs text-blue-600">Loading...</span>
        )}
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {financialData.map((data) => (
          <div
            key={data.symbol}
            className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            title={data.description}
          >
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">
                {data.name}
              </p>
              <p className="text-xs text-gray-500">{data.symbol}</p>
            </div>
            <Switch
              checked={visibleCharts[data.symbol]}
              onCheckedChange={() => onToggle(data.symbol)}
              className="ml-2"
            />
          </div>
        ))}
      </div>
      
      <p className="text-xs text-gray-500 mt-2">
        Toggle comparisons to overlay on the price chart
      </p>
    </div>
  );
}