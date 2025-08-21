import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBsYWNlaG9sZGVyIiwicm9sZSI6ImFub24iLCJpYXQiOjE2NDk3NzEyMDAuZXhwIjoxOTY1MzQ3MjAwfQ.fake-key-for-placeholder';

// Only create Supabase client if we have valid configuration
const isValidSupabaseConfig = supabaseUrl && 
  supabaseAnonKey && 
  supabaseUrl !== 'your_supabase_url_here' && 
  supabaseUrl !== 'YOUR_SUPABASE_URL' &&
  supabaseUrl.startsWith('https://') &&
  supabaseAnonKey !== 'YOUR_SUPABASE_ANON_KEY';

export const supabase = isValidSupabaseConfig 
  ? createClient(supabaseUrl, supabaseAnonKey)
  : createClient('https://placeholder.supabase.co', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBsYWNlaG9sZGVyIiwicm9sZSI6ImFub24iLCJpYXQiOjE2NDk3NzEyMDAuZXhwIjoxOTY1MzQ3MjAwfQ.fake-key-for-placeholder');
export type Database = {
  public: {
    Tables: {
      dishes: {
        Row: {
          id: string;
          name: string;
          description: string | null;
          category: string;
          is_featured: boolean;
          is_hidden: boolean;
          image_url: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          description?: string | null;
          category?: string;
          is_featured?: boolean;
          is_hidden?: boolean;
          image_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          description?: string | null;
          category?: string;
          is_featured?: boolean;
          is_hidden?: boolean;
          image_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      price_history: {
        Row: {
          id: string;
          dish_id: string;
          price: number;
          date: string;
          created_at: string;
          created_by: string | null;
        };
        Insert: {
          id?: string;
          dish_id: string;
          price: number;
          date?: string;
          created_at?: string;
          created_by?: string | null;
        };
        Update: {
          id?: string;
          dish_id?: string;
          price?: number;
          date?: string;
          created_at?: string;
          created_by?: string | null;
        };
      };
    };
  };
};