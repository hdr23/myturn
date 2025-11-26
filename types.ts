
export interface User {
  id: string;
  name: string;
  color: string;
}

export interface WatchLog {
  id: string;
  userId: string;
  showName: string;
  durationHours: number;
  date: string; // YYYY-MM-DD
  timestamp: number;
}

export enum Tab {
  DASHBOARD = 'DASHBOARD',
  HISTORY = 'HISTORY'
}
