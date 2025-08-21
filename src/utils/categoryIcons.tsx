import React from 'react';
import { Coffee, Sandwich, Soup, Salad, Cookie, Apple, TagIcon as Taco } from 'lucide-react';

export const categoryIcons = {
  drinks: Coffee,
  wraps: Taco,
  sandwiches: Sandwich,
  soups: Soup,
  salads: Salad,
  desserts: Cookie,
  snacks: Apple,
} as const;

export type CategoryType = keyof typeof categoryIcons;

interface CategoryIconProps {
  category: string;
  className?: string;
}

export function CategoryIcon({ category, className = "w-5 h-5" }: CategoryIconProps) {
  const IconComponent = categoryIcons[category as CategoryType] || Sandwich;
  return <IconComponent className={className} />;
}

export function getCategoryColor(category: string): string {
  const colors = {
    drinks: 'text-blue-600 bg-blue-50',
    wraps: 'text-green-600 bg-green-50',
    sandwiches: 'text-orange-600 bg-orange-50',
    soups: 'text-red-600 bg-red-50',
    salads: 'text-emerald-600 bg-emerald-50',
    desserts: 'text-purple-600 bg-purple-50',
    snacks: 'text-yellow-600 bg-yellow-50',
  };
  return colors[category as CategoryType] || 'text-gray-600 bg-gray-50';
}