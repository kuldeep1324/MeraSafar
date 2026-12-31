export interface ChecklistItem {
  id: string;
  label: string;
  done: boolean;
}

export interface TripPlan {
  id: string;
  city: string;
  state: string;
  dates: string;
  budgetPerDay: number;
  isOfflineSaved: boolean;
  checklist: ChecklistItem[];
}

export interface ExperienceReport {
  id: string;
  city: string;
  bestSeason: string;
  regularCost: string;
  peakCost: string;
  foodAndStay: string;
  problemOrScam: string;
}
