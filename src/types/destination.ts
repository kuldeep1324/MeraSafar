export interface Destination {
  id: string;
  city: string;
  state: string;
  dailyBudgetRegular: number;
  dailyBudgetPeak: number;
  soloSafetyScore: number;
  seasonStatus: 'Go Now' | 'Caution' | 'Avoid';
  aiRealitySummary: string;
  topScamAlert: string;
  verifiedReportsCount: number;
}
