import { mockFetchStats, mockFetchData, mockToggleAdmin } from './mockApi';

const API_BASE_URL_KEY = 'API_BASE_URL';
const USE_MOCK_DATA_KEY = 'USE_MOCK_DATA';

export function getApiBaseUrl(): string | null {
  const envUrl = import.meta.env.VITE_API_BASE_URL;
  if (envUrl) return envUrl;
  
  return localStorage.getItem(API_BASE_URL_KEY);
}

export function setApiBaseUrl(url: string): void {
  localStorage.setItem(API_BASE_URL_KEY, url);
  // Disable mock mode when setting a real URL
  localStorage.removeItem(USE_MOCK_DATA_KEY);
}

export function clearApiBaseUrl(): void {
  localStorage.removeItem(API_BASE_URL_KEY);
}

export function isUseMockData(): boolean {
  return localStorage.getItem(USE_MOCK_DATA_KEY) === 'true';
}

export function setUseMockData(useMock: boolean): void {
  if (useMock) {
    localStorage.setItem(USE_MOCK_DATA_KEY, 'true');
  } else {
    localStorage.removeItem(USE_MOCK_DATA_KEY);
  }
}

export async function fetchStats() {
  //todo: remove mock functionality
  if (isUseMockData()) {
    return mockFetchStats();
  }
  
  const baseUrl = getApiBaseUrl();
  if (!baseUrl) throw new Error('API base URL not configured');
  
  const response = await fetch(`${baseUrl}/api/stats`);
  if (!response.ok) throw new Error('Failed to fetch stats');
  return response.json();
}

export async function fetchData(limit: number = 120) {
  //todo: remove mock functionality
  if (isUseMockData()) {
    return mockFetchData(limit);
  }
  
  const baseUrl = getApiBaseUrl();
  if (!baseUrl) throw new Error('API base URL not configured');
  
  const response = await fetch(`${baseUrl}/api/data?limit=${limit}`);
  if (!response.ok) throw new Error('Failed to fetch data');
  return response.json();
}

export async function toggleAdmin() {
  //todo: remove mock functionality
  if (isUseMockData()) {
    return mockToggleAdmin();
  }
  
  const baseUrl = getApiBaseUrl();
  if (!baseUrl) throw new Error('API base URL not configured');
  
  try {
    const response = await fetch(`${baseUrl}/api/admin/toggle`, {
      method: 'POST',
    });
    if (!response.ok) throw new Error('Failed to toggle admin');
    return response.json();
  } catch (error) {
    // CORS or network error - gracefully hide this feature
    throw error;
  }
}

export interface HealthData {
  time: string;
  heartRate: number;
  steps: number;
  sleepHours: number;
  user: string;
}

export interface StatsData {
  avgHeartRate: number;
  minHeartRate: number;
  maxHeartRate: number;
  stepsToday: number;
}
