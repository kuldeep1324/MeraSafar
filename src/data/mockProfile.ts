import { UserProfile } from '../types/profile';

export const MOCK_PROFILE: UserProfile = {
  name: 'Kuldeep',
  handle: '@kuldeep_travels',
  bio: 'Solo budget explorer • Himachal & MP circuits • Sharing real street prices & safety checks.',
  isLocalExpert: true,
  badges: ['Local Expert: MP', 'Solo Safety Scout', 'Scam Buster'],
  stats: {
    tripsLogged: 7,
    helpfulVotes: 184,
    citiesExplored: 11,
  },
  albums: [
    {
      id: 'alb-1',
      city: 'Ujjain',
      subLocations: ['Mahakal Lok', 'Omkareshwar', 'Ram Ghat'],
      photoCount: 18,
      coverColor: '#0F766E',
      dateVisited: 'Dec 2026',
    },
    {
      id: 'alb-2',
      city: 'Shimla',
      subLocations: ['Mall Road', 'Jakhoo Temple', 'Kufri'],
      photoCount: 20,
      coverColor: '#1D4ED8',
      dateVisited: 'Oct 2026',
    },
    {
      id: 'alb-3',
      city: 'Manali',
      subLocations: ['Old Manali', 'Solang Valley', 'Hidimba Temple'],
      photoCount: 14,
      coverColor: '#B45309',
      dateVisited: 'Aug 2026',
    },
  ],
  guides: [
    {
      id: 'g-1',
      city: 'Ujjain',
      title: 'Under ₹1,000/day Solo Temple & Hygienic Food Guide',
      helpfulVotes: 92,
      date: '2 weeks ago',
    },
    {
      id: 'g-2',
      city: 'Shimla',
      title: 'ISBT to Mall Road without getting scammed by cab touts',
      helpfulVotes: 64,
      date: '1 month ago',
    },
  ],
};
