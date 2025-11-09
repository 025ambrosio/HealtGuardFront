const API_BASE_URL_KEY = 'API_BASE_URL';

export function getApiBaseUrl(): string | null {
  const envUrl = import.meta.env.VITE_API_BASE_URL;
  if (envUrl) return envUrl;
  
  return localStorage.getItem(API_BASE_URL_KEY);
}

export function setApiBaseUrl(url: string): void {
  localStorage.setItem(API_BASE_URL_KEY, url);
}

export function clearApiBaseUrl(): void {
  localStorage.removeItem(API_BASE_URL_KEY);
}

export async function fetchStats() {
  const baseUrl = getApiBaseUrl();
  if (!baseUrl) throw new Error('API base URL not configured');
  
  const response = await fetch(`${baseUrl}/api/stats`);
  if (!response.ok) throw new Error('Failed to fetch stats');
  return response.json();
}

export async function fetchData(limit: number = 120) {
  const baseUrl = getApiBaseUrl();
  if (!baseUrl) throw new Error('API base URL not configured');
  
  const response = await fetch(`${baseUrl}/api/data?limit=${limit}`);
  if (!response.ok) throw new Error('Failed to fetch data');
  return response.json();
}

export async function toggleAdmin() {
  const baseUrl = getApiBaseUrl();
  if (!baseUrl) throw new Error('API base URL not configured');
  
  const response = await fetch(`${baseUrl}/api/admin/toggle`, {
    method: 'POST',
  });
  if (!response.ok) throw new Error('Failed to toggle admin');
  return response.json();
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
