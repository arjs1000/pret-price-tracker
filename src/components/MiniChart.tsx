import React from 'react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';

interface MiniChartProps {
  data: { date: string; price: number }[];
  isPositive: boolean;
  className?: string;
}

export function MiniChart({ data, isPositive, className = "" }: MiniChartProps) {
  const chartData = data.slice(-7).map(item => ({
    price: item.price
  }));

  return (
    <div className={`h-12 w-20 ${className}`}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData}>
          <Line 
            type="monotone" 
            dataKey="price" 
            stroke={isPositive ? '#10b981' : '#ef4444'}
            strokeWidth={1.5}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}