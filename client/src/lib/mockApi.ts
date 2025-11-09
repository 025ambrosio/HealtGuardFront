//todo: remove mock functionality
// Mock API for development and testing when backend is not available

import { HealthData, StatsData } from './api';

const users = ['Alice Johnson', 'Bob Smith', 'Carol Davis', 'David Wilson'];

// Generate realistic heart rate data
function generateHeartRate(baseRate: number = 70): number {
  const variation = Math.random() * 20 - 10;
  return Math.round(Math.max(50, Math.min(120, baseRate + variation)));
}

// Generate realistic steps
function generateSteps(): number {
  return Math.floor(Math.random() * 500) + 200;
}

// Generate realistic sleep hours
function generateSleepHours(): number {
  return Math.round((Math.random() * 3 + 5) * 10) / 10;
}

// Generate mock health data
export function generateMockData(limit: number = 120): HealthData[] {
  const data: HealthData[] = [];
  const now = Date.now();
  
  for (let i = 0; i < limit; i++) {
    const time = new Date(now - (limit - i - 1) * 5 * 60 * 1000); // 5 minute intervals
    data.push({
      time: time.toISOString(),
      heartRate: generateHeartRate(),
      steps: generateSteps(),
      sleepHours: generateSleepHours(),
      user: users[Math.floor(Math.random() * users.length)],
    });
  }
  
  return data;
}

// Calculate stats from mock data
export function generateMockStats(data: HealthData[]): StatsData {
  if (data.length === 0) {
    return {
      avgHeartRate: 0,
      minHeartRate: 0,
      maxHeartRate: 0,
      stepsToday: 0,
    };
  }
  
  const heartRates = data.map(d => d.heartRate);
  const totalSteps = data.reduce((sum, d) => sum + d.steps, 0);
  
  return {
    avgHeartRate: Math.round(heartRates.reduce((sum, hr) => sum + hr, 0) / heartRates.length),
    minHeartRate: Math.min(...heartRates),
    maxHeartRate: Math.max(...heartRates),
    stepsToday: totalSteps,
  };
}

// Mock API functions that simulate network delay
export async function mockFetchStats(): Promise<StatsData> {
  await new Promise(resolve => setTimeout(resolve, 300));
  const data = generateMockData(120);
  return generateMockStats(data);
}

export async function mockFetchData(limit: number = 120): Promise<HealthData[]> {
  await new Promise(resolve => setTimeout(resolve, 400));
  return generateMockData(limit);
}

export async function mockToggleAdmin(): Promise<{ success: boolean }> {
  await new Promise(resolve => setTimeout(resolve, 200));
  return { success: true };
}
