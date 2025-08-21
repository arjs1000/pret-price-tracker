import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { format } from 'date-fns';
import { ExternalLink } from 'lucide-react';

interface ChartData {
  date: string;
  price: number;
  [key: string]: any;
}

interface AdvancedPriceChartProps {
  data: ChartData[];
  title: string;
  overlayData?: { symbol: string; name: string; data: { date: string; value: number }[]; color: string }[];
  sources?: { symbol: string; name: string; source: string; sourceUrl: string; description: string }[];
  height?: number;
}

const PRET_COLOR = 'rgb(159, 27, 50)';

const getLineColor = (symbol: string): string => {
  const colors: Record<string, string> = {
    'UK-RPI': '#ef4444', // Red
    'XAU-GBP': '#fbbf24', // Gold
    'UKX': '#3b82f6', // Blue for FTSE100
    'SPX': '#10b981', // Green for S&P500
    'GBPUSD': '#8b5cf6', // Purple
    'UK-HPI': '#f59e0b', // Orange
    'BTC-GBP': '#f97316', // Bitcoin orange
  };
  return colors[symbol] || '#6b7280';
};
export function AdvancedPriceChart({ 
  data, 
  title, 
  overlayData = [],
  sources = [],
  height = 400 
}: AdvancedPriceChartProps) {
  // Combine main data with overlay data
  const combinedData = data.map(item => {
    const combined: any = {
      date: format(new Date(item.date), 'MMM dd'),
      price: item.price,
      displayDate: item.date
    };

    // Add overlay data points for the same date
    overlayData.forEach(overlay => {
      const matchingPoint = overlay.data.find(point => point.date === item.date);
      if (matchingPoint) {
        // Normalize overlay data to similar scale as price data for better visualization
        const normalizedValue = matchingPoint.value * (data[0]?.price || 100) / (overlay.data[0]?.value || 1);
        combined[overlay.symbol] = normalizedValue;
      }
    });

    return combined;
  });

  const formatTooltipValue = (value: number, name: string) => {
    if (name === 'price') {
      return [`£${(value / 100).toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, title];
    }
    
    const overlay = overlayData.find(o => o.symbol === name);
    if (overlay) {
      const originalValue = value * (overlay.data[0]?.value || 1) / (data[0]?.price || 100);
      if (overlay.symbol === 'GBPUSD') return [`$${originalValue.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, overlay.name];
      if (overlay.symbol === 'UK-RPI') return [`${originalValue.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%`, overlay.name];
      if (overlay.symbol === 'XAU-GBP') return [`£${originalValue.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, overlay.name];
      if (overlay.symbol === 'BTC-GBP') return [`£${originalValue.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, overlay.name];
      return [`${originalValue.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, overlay.name];
    }
    
    return [value, name];
  };

  // Calculate dynamic Y-axis domain
  const allValues = [
    ...combinedData.map(d => d.price),
    ...combinedData.flatMap(d => 
      overlayData.map(overlay => d[overlay.symbol]).filter(Boolean)
    )
  ].filter(Boolean);
  
  const minValue = Math.min(...allValues);
  const maxValue = Math.max(...allValues);
  const padding = (maxValue - minValue) * 0.1;
  const yAxisDomain = [
    Math.max(0, minValue - padding),
    maxValue + padding
  ];
  return (
    <div>
      <div className="bg-white rounded-lg shadow-lg border border-gray-200 p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-6">{title}</h3>
        <div style={{ height }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={combinedData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis 
                dataKey="date" 
                stroke="#666"
                fontSize={12}
                tick={{ fill: '#666' }}
              />
              <YAxis 
                stroke="#666"
                fontSize={12}
                tick={{ fill: '#666' }}
                tickFormatter={(value) => `£${(value / 100).toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
                domain={yAxisDomain}
              />
              <Tooltip
                labelStyle={{ color: '#333' }}
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #ddd',
                  borderRadius: '8px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                }}
                formatter={formatTooltipValue}
                labelFormatter={(label) => `Date: ${label}`}
              />
              <Legend />
              
              {/* Main price line */}
              <Line 
                type="monotone" 
                dataKey="price" 
                stroke={PRET_COLOR}
                strokeWidth={3}
                dot={false}
                activeDot={{ r: 6, stroke: PRET_COLOR, strokeWidth: 2, fill: '#fff' }}
                name={title}
              />
              
              {/* Overlay lines */}
              {overlayData.map(overlay => (
                <Line
                  key={overlay.symbol}
                  type="monotone"
                  dataKey={overlay.symbol}
                  stroke={getLineColor(overlay.symbol)}
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={false}
                  activeDot={{ r: 4, stroke: getLineColor(overlay.symbol), strokeWidth: 2, fill: '#fff' }}
                  name={overlay.name}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
      
      {/* Sources Legend */}
      {sources.length > 0 && (
        <div className="mt-4 bg-gray-50 rounded-lg p-4">
          <h4 className="text-sm font-semibold text-gray-900 mb-3">Data Sources</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {sources.map((source) => (
              <div key={source.symbol} className="flex items-center justify-between text-xs">
                <div className="flex items-center space-x-2">
                  <div 
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: getLineColor(source.symbol) }}
                  />
                  <span className="font-medium text-gray-700">{source.name}</span>
                </div>
                {source.sourceUrl && source.sourceUrl !== '#' && (
                  <a
                    href={source.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-800 flex items-center transition-colors"
                    title={`View ${source.name} on ${source.source}`}
                  >
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}