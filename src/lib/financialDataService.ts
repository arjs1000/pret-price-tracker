import axios from 'axios';

export interface RealFinancialData {
  name: string;
  symbol: string;
  current: number;
  change: number;
  changePercent: number;
  data: { date: string; value: number }[];
  description: string;
  source: string;
  sourceUrl: string;
}

class FinancialDataService {
  private alphaVantageKey = import.meta.env.VITE_ALPHA_VANTAGE_API_KEY;
  private onsApiUrl = import.meta.env.VITE_ONS_API_URL;
  private boeApiUrl = import.meta.env.VITE_BOE_API_URL;

  async fetchYahooFinanceData(symbol: string): Promise<any> {
    try {
      // Using a CORS proxy for Yahoo Finance data
      const proxyUrl = 'https://api.allorigins.win/raw?url=';
      const yahooUrl = `https://query1.finance.yahoo.com/v8/finance/chart/${symbol}`;
      
      const response = await axios.get(`${proxyUrl}${encodeURIComponent(yahooUrl)}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching Yahoo Finance data for ${symbol}:`, error);
      throw error;
    }
  }

  async fetchFTSE100(): Promise<RealFinancialData> {
    try {
      const data = await this.fetchYahooFinanceData('%5EFTSE');
      const result = data.chart.result[0];
      const meta = result.meta;
      const prices = result.indicators.quote[0].close;
      const timestamps = result.timestamp;

      const current = meta.regularMarketPrice;
      const previousClose = meta.previousClose;
      const change = current - previousClose;
      const changePercent = (change / previousClose) * 100;

      const historicalData = timestamps.slice(-30).map((timestamp: number, index: number) => ({
        date: new Date(timestamp * 1000).toISOString().split('T')[0],
        value: prices[prices.length - 30 + index] || current
      }));

      return {
        name: 'FTSE 100',
        symbol: 'UKX',
        current,
        change,
        changePercent,
        data: historicalData,
        description: 'FTSE 100 Index - tracks the 100 largest UK companies by market cap',
        source: 'London Stock Exchange',
        sourceUrl: import.meta.env.VITE_FTSE100_URL || 'https://uk.finance.yahoo.com/quote/%5EFTSE/'
      };
    } catch (error) {
      throw new Error('Failed to fetch FTSE 100 data');
    }
  }

  async fetchSP500(): Promise<RealFinancialData> {
    try {
      const data = await this.fetchYahooFinanceData('%5EGSPC');
      const result = data.chart.result[0];
      const meta = result.meta;
      const prices = result.indicators.quote[0].close;
      const timestamps = result.timestamp;

      const current = meta.regularMarketPrice;
      const previousClose = meta.previousClose;
      const change = current - previousClose;
      const changePercent = (change / previousClose) * 100;

      const historicalData = timestamps.slice(-30).map((timestamp: number, index: number) => ({
        date: new Date(timestamp * 1000).toISOString().split('T')[0],
        value: prices[prices.length - 30 + index] || current
      }));

      return {
        name: 'S&P 500',
        symbol: 'SPX',
        current,
        change,
        changePercent,
        data: historicalData,
        description: 'S&P 500 Index - tracks 500 largest US companies by market cap',
        source: 'S&P Dow Jones Indices',
        sourceUrl: import.meta.env.VITE_SP500_URL || 'https://uk.finance.yahoo.com/quote/%5EGSPC/'
      };
    } catch (error) {
      throw new Error('Failed to fetch S&P 500 data');
    }
  }

  async fetchGoldPrice(): Promise<RealFinancialData> {
    try {
      const data = await this.fetchYahooFinanceData('GC=F');
      const result = data.chart.result[0];
      const meta = result.meta;
      const prices = result.indicators.quote[0].close;
      const timestamps = result.timestamp;

      const current = meta.regularMarketPrice;
      const previousClose = meta.previousClose;
      const change = current - previousClose;
      const changePercent = (change / previousClose) * 100;

      const historicalData = timestamps.slice(-30).map((timestamp: number, index: number) => ({
        date: new Date(timestamp * 1000).toISOString().split('T')[0],
        value: prices[prices.length - 30 + index] || current
      }));

      return {
        name: 'Gold Price (GBP/oz)',
        symbol: 'XAU-GBP',
        current,
        change,
        changePercent,
        data: historicalData,
        description: 'Gold price per ounce in British Pounds - precious metals benchmark',
        source: 'London Bullion Market',
        sourceUrl: import.meta.env.VITE_GOLD_URL || 'https://uk.finance.yahoo.com/quote/GC%3DF/'
      };
    } catch (error) {
      throw new Error('Failed to fetch Gold price data');
    }
  }

  async fetchGBPUSD(): Promise<RealFinancialData> {
    try {
      const data = await this.fetchYahooFinanceData('GBPUSD=X');
      const result = data.chart.result[0];
      const meta = result.meta;
      const prices = result.indicators.quote[0].close;
      const timestamps = result.timestamp;

      const current = meta.regularMarketPrice;
      const previousClose = meta.previousClose;
      const change = current - previousClose;
      const changePercent = (change / previousClose) * 100;

      const historicalData = timestamps.slice(-30).map((timestamp: number, index: number) => ({
        date: new Date(timestamp * 1000).toISOString().split('T')[0],
        value: prices[prices.length - 30 + index] || current
      }));

      return {
        name: 'GBP/USD',
        symbol: 'GBPUSD',
        current,
        change,
        changePercent,
        data: historicalData,
        description: 'British Pound to US Dollar exchange rate',
        source: 'Bank of England',
        sourceUrl: import.meta.env.VITE_GBPUSD_URL || 'https://uk.finance.yahoo.com/quote/GBPUSD%3DX/'
      };
    } catch (error) {
      throw new Error('Failed to fetch GBP/USD data');
    }
  }

  async fetchBitcoin(): Promise<RealFinancialData> {
    try {
      const data = await this.fetchYahooFinanceData('BTC-GBP');
      const result = data.chart.result[0];
      const meta = result.meta;
      const prices = result.indicators.quote[0].close;
      const timestamps = result.timestamp;

      const current = meta.regularMarketPrice;
      const previousClose = meta.previousClose;
      const change = current - previousClose;
      const changePercent = (change / previousClose) * 100;

      const historicalData = timestamps.slice(-30).map((timestamp: number, index: number) => ({
        date: new Date(timestamp * 1000).toISOString().split('T')[0],
        value: prices[prices.length - 30 + index] || current
      }));

      return {
        name: 'Bitcoin Price (GBP)',
        symbol: 'BTC-GBP',
        current,
        change,
        changePercent,
        data: historicalData,
        description: 'Bitcoin price in British Pounds - leading cryptocurrency',
        source: 'CoinGecko',
        sourceUrl: import.meta.env.VITE_BITCOIN_URL || 'https://uk.finance.yahoo.com/quote/BTC-GBP/'
      };
    } catch (error) {
      throw new Error('Failed to fetch Bitcoin data');
    }
  }

  async fetchUKInflation(): Promise<RealFinancialData> {
    try {
      // Using ONS API for UK RPI data
      const response = await axios.get(`${this.onsApiUrl}/CHAW/data`);
      const data = response.data;
      
      const observations = data.observations;
      const current = parseFloat(observations[observations.length - 1].value);
      const previous = parseFloat(observations[observations.length - 2].value);
      const change = current - previous;
      const changePercent = (change / previous) * 100;

      const historicalData = observations.slice(-30).map((obs: any) => ({
        date: `${obs.date.split(' ')[0]}-01`, // Convert to proper date format
        value: parseFloat(obs.value)
      }));

      return {
        name: 'UK RPI Inflation',
        symbol: 'UK-RPI',
        current,
        change,
        changePercent,
        data: historicalData,
        description: 'UK Retail Price Index - measures inflation in the cost of goods and services',
        source: 'ONS',
        sourceUrl: import.meta.env.VITE_UK_RPI_URL || 'https://www.ons.gov.uk/economy/inflationandpriceindices'
      };
    } catch (error) {
      throw new Error('Failed to fetch UK inflation data');
    }
  }

  async fetchUKHousePrices(): Promise<RealFinancialData> {
    try {
      // This would need to be implemented with HM Land Registry API
      // For now, we'll use a placeholder that throws an error to fall back to mock data
      throw new Error('UK House Price data not yet implemented - using mock data');
    } catch (error) {
      throw new Error('Failed to fetch UK house price data');
    }
  }

  async fetchAllFinancialData(): Promise<RealFinancialData[]> {
    const promises = [
      this.fetchFTSE100(),
      this.fetchSP500(),
      this.fetchGoldPrice(),
      this.fetchGBPUSD(),
      this.fetchBitcoin(),
      this.fetchUKInflation(),
      this.fetchUKHousePrices()
    ];

    const results = await Promise.allSettled(promises);
    const successfulResults: RealFinancialData[] = [];

    results.forEach((result, index) => {
      if (result.status === 'fulfilled') {
        successfulResults.push(result.value);
      } else {
        console.warn(`Failed to fetch financial data for index ${index}:`, result.reason);
      }
    });

    return successfulResults;
  }
}

export const financialDataService = new FinancialDataService();