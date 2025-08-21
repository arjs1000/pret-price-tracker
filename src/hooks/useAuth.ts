import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import type { User } from '@supabase/supabase-js';

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const USE_MOCK_DATA = import.meta.env.VITE_USE_MOCK_DATA === 'true';

  useEffect(() => {
    if (USE_MOCK_DATA) {
      // Skip auth in mock mode
      setUser(null);
      setLoading(false);
      return;
    }
    
    // Check if Supabase is configured
    const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
    const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
    
    if (!supabaseUrl || !supabaseKey || supabaseUrl === 'your_supabase_url_here') {
      setError('Supabase not configured for authentication');
      setLoading(false);
      return;
    }

    // Get initial session
    supabase.auth.getSession().then(({ data: { session }, error }) => {
      if (error) {
        setError(error.message);
      }
      setUser(session?.user ?? null);
      setLoading(false);
    }).catch(err => {
      setError(err.message);
      setLoading(false);
    });

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const signIn = async (email: string, password: string) => {
    if (USE_MOCK_DATA) {
      return { error: new Error('Authentication not available in mock mode') };
    }
    
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    return { error };
  };

  const signUp = async (email: string, password: string) => {
    if (USE_MOCK_DATA) {
      return { error: new Error('Authentication not available in mock mode') };
    }
    
    const { error } = await supabase.auth.signUp({
      email,
      password,
    });
    return { error };
  };

  const signOut = async () => {
    if (USE_MOCK_DATA) {
      return { error: new Error('Authentication not available in mock mode') };
    }
    
    const { error } = await supabase.auth.signOut();
    return { error };
  };

  return {
    user,
    loading,
    error,
    signIn,
    signUp,
    signOut,
  };
}