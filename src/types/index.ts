// src/types/index.ts
export interface Session {
  id?: string;
  game: string;
  result: 'win' | 'loss';
  amount: number;
  emotion?: string;
  reason?: string;
  timestamp?: any;
}

export interface ChartData {
  name: string;
  'Win Rate': number;
  'Total Profit': number;
}
