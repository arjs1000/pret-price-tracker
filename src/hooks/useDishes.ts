import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import type { Database } from '../lib/supabase';
import { mockDishes, type MockDishWithPrices } from '../data/mockData';

type Dish = Database['public']['Tables']['dishes']['Row'];
type PriceHistory = Database['public']['Tables']['price_history']['Row'];

export interface DishWithPrices extends Dish {
  price_history: PriceHistory[];
  current_price?: number;
  price_change?: number;
  price_change_percent?: number;
}

const USE_MOCK_DATA = import.meta.env.VITE_USE_MOCK_DATA === 'true';
const MOCK_LOADING_DELAY = parseInt(import.meta.env.VITE_MOCK_LOADING_DELAY || '1000');

export function useDishes() {
  const [dishes, setDishes] = useState<DishWithPrices[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchDishes();
  }, []);

  const fetchDishes = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Use mock data if configured
      if (USE_MOCK_DATA) {
        await new Promise(resolve => setTimeout(resolve, MOCK_LOADING_DELAY));
        setDishes(mockDishes as DishWithPrices[]);
        setLoading(false);
        return;
      }
      
      // Check if Supabase is configured
      const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
      const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
      
      if (!supabaseUrl || !supabaseKey || supabaseUrl === 'your_supabase_url_here') {
        throw new Error('Supabase not configured. Please set up your environment variables or enable mock data.');
      }
      
      // Fetch dishes with price history
      const { data: dishesData, error: dishesError } = await supabase
        .from('dishes')
        .select(`
          *,
          price_history (
            id,
            price,
            date,
            created_at
          )
        `)
        .order('name');

      if (dishesError) throw dishesError;

      // Calculate current price and price changes
      const dishesWithCalculations = dishesData.map(dish => {
        const sortedPrices = dish.price_history.sort((a, b) => 
          new Date(b.date).getTime() - new Date(a.date).getTime()
        );
        
        const current_price = sortedPrices[0]?.price || 0;
        const previous_price = sortedPrices[1]?.price || current_price;
        const price_change = current_price - previous_price;
        const price_change_percent = previous_price > 0 ? (price_change / previous_price) * 100 : 0;

        return {
          ...dish,
          current_price,
          price_change,
          price_change_percent
        };
      });

      setDishes(dishesWithCalculations);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch dishes';
      setError(errorMessage);
      console.error('Error fetching dishes:', err);
      
      // Fallback to mock data on error if not already using it
      if (!USE_MOCK_DATA) {
        console.warn('Falling back to mock data due to error');
        setDishes(mockDishes as DishWithPrices[]);
      }
    } finally {
      setLoading(false);
    }
  };

  const addDish = async (dish: Database['public']['Tables']['dishes']['Insert']) => {
    if (USE_MOCK_DATA) {
      throw new Error('Cannot add dishes in mock mode. Please configure Supabase.');
    }
    
    try {
      const { error } = await supabase
        .from('dishes')
        .insert([dish]);
      
      if (error) throw error;
      await fetchDishes();
    } catch (err) {
      throw err instanceof Error ? err : new Error('Failed to add dish');
    }
  };

  const updateDish = async (id: string, updates: Database['public']['Tables']['dishes']['Update']) => {
    if (USE_MOCK_DATA) {
      throw new Error('Cannot update dishes in mock mode. Please configure Supabase.');
    }
    
    try {
      const { error } = await supabase
        .from('dishes')
        .update(updates)
        .eq('id', id);
      
      if (error) throw error;
      await fetchDishes();
    } catch (err) {
      throw err instanceof Error ? err : new Error('Failed to update dish');
    }
  };

  const addPrice = async (dishId: string, price: number, date?: string) => {
    if (USE_MOCK_DATA) {
      throw new Error('Cannot add prices in mock mode. Please configure Supabase.');
    }
    
    try {
      const { error } = await supabase
        .from('price_history')
        .insert([{
          dish_id: dishId,
          price,
          date: date || new Date().toISOString().split('T')[0]
        }]);
      
      if (error) throw error;
      await fetchDishes();
    } catch (err) {
      throw err instanceof Error ? err : new Error('Failed to add price');
    }
  };

  return {
    dishes,
    loading,
    error,
    fetchDishes,
    addDish,
    updateDish,
    addPrice
  };
}