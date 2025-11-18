export interface Session {
  id: string;
  game: string;
  result: "win" | "loss";
  amount: number;
  [key: string]: string | number;
}

export interface ChartData {
  name: string;
  "Win Rate": number;
  "Total Profit": number;
}

export interface PerformanceAnalysis {
  winRate: number;
  emotionalBias: string;
  insights: string[];
}
