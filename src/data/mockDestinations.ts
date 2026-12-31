import { Destination } from '../types/destination';

export const MOCK_DESTINATIONS: Destination[] = [
  {
    id: 'shimla-hp',
    city: 'Shimla',
    state: 'Himachal Pradesh',
    dailyBudgetRegular: 1400,
    dailyBudgetPeak: 2800,
    soloSafetyScore: 4.6,
    seasonStatus: 'Go Now',
    aiRealitySummary:
      'Mall Road hostels fill up fast on weekends. Take HRTC buses from ISBT instead of private cabs to save ₹600+. Evening walks till 9:30 PM are solo-safe.',
    topScamAlert: 'Fake "snow point" taxi packages near Ridge charging ₹2,500+ for 5km.',
    verifiedReportsCount: 42,
  },
  {
    id: 'ujjain-mp',
    city: 'Ujjain',
    state: 'Madhya Pradesh',
    dailyBudgetRegular: 950,
    dailyBudgetPeak: 1900,
    soloSafetyScore: 4.8,
    seasonStatus: 'Go Now',
    aiRealitySummary:
      'Book Mahakal Bhasma Aarti online 15 days prior. E-rickshaws from station to Mahakal Lok cost ₹20 shared. Hygienic thalis available near Freeganj for ₹120.',
    topScamAlert: 'Touts outside temple gates promising "VIP fast darshan" for ₹1,000.',
    verifiedReportsCount: 68,
  },
  {
    id: 'manali-hp',
    city: 'Manali',
    state: 'Himachal Pradesh',
    dailyBudgetRegular: 1600,
    dailyBudgetPeak: 3500,
    soloSafetyScore: 4.4,
    seasonStatus: 'Caution',
    aiRealitySummary:
      'Stay in Old Manali for cheap dorms (₹400–₹600) and better cafes. Check highway status before leaving due to winter snow bottlenecks.',
    topScamAlert: 'Overpriced snow gear rentals on Solang road—rent in town for ₹250.',
    verifiedReportsCount: 51,
  },
];
