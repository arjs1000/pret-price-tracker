import { useState, useEffect } from 'react';
import { financialDataService, type RealFinancialData } from '../lib/financialDataService';
import { mockFinancialData, type MockFinancialData } from '../data/mockData';

export type FinancialData = RealFinancialData;

const USE_MOCK_DATA = import.meta.env.VITE_USE_MOCK_DATA === 'true';
const USE_REAL_FINANCIAL_DATA = import.meta.env.VITE_USE_REAL_FINANCIAL_DATA === 'true';
const MOCK_LOADING_DELAY = parseInt(import.meta.env.VITE_MOCK_LOADING_DELAY || '1000');
const UPDATE_INTERVAL = parseInt(import.meta.env.VITE_FINANCIAL_UPDATE_INTERVAL || '300000');

export function useFinancialData() {
  const [financialData, setFinancialData] = useState<FinancialData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchFinancialData();
  }, []);

  const fetchFinancialData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Use mock data for Pret items, but real data for financial indicators if configured
      if (USE_MOCK_DATA && !USE_REAL_FINANCIAL_DATA) {
        await new Promise(resolve => setTimeout(resolve, MOCK_LOADING_DELAY));
        setFinancialData(mockFinancialData as FinancialData[]);
        return;
      }
      
      // Fetch real financial data
      if (USE_REAL_FINANCIAL_DATA) {
        const realData = await financialDataService.fetchAllFinancialData();
        
        // If we got some real data, use it; otherwise fall back to mock
        if (realData.length > 0) {
          setFinancialData(realData);
        } else {
          console.warn('No real financial data available, using mock data');
          setFinancialData(mockFinancialData as FinancialData[]);
        }
      } else {
        // Use mock data
        await new Promise(resolve => setTimeout(resolve, MOCK_LOADING_DELAY));
        setFinancialData(mockFinancialData as FinancialData[]);
      }
      
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch financial data';
      setError(errorMessage);
      console.error('Error fetching financial data:', err);
      
      // Fallback to mock data on error (only for financial data, not Pret items)
      setFinancialData(mockFinancialData as FinancialData[]);
    } finally {
      setLoading(false);
    }
  };

  // Set up auto-refresh for real financial data
  useEffect(() => {
    if (USE_REAL_FINANCIAL_DATA && !USE_MOCK_DATA) {
      const interval = setInterval(fetchFinancialData, UPDATE_INTERVAL);
      return () => clearInterval(interval);
    }
  }, []);

  const refetch = () => {
    fetchFinancialData();
  };

  return { financialData, loading, error, refetch };
}