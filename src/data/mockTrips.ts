import { TripPlan } from '../types/trip';

export const MOCK_TRIPS: TripPlan[] = [
  {
    id: 'trip-1',
    city: 'Ujjain & Omkareshwar',
    state: 'Madhya Pradesh',
    dates: '12 Jan – 15 Jan',
    budgetPerDay: 1100,
    isOfflineSaved: true,
    checklist: [
      { id: 'c1', label: 'Book Mahakal Bhasma Aarti online slot', done: true },
      { id: 'c2', label: 'Download offline map pins for Freeganj thali spots', done: true },
      { id: 'c3', label: 'Keep ₹200 cash for shared e-rickshaws', done: false },
    ],
  },
  {
    id: 'trip-2',
    city: 'Shimla Solo Circuit',
    state: 'Himachal Pradesh',
    dates: '05 Feb – 09 Feb',
    budgetPerDay: 1500,
    isOfflineSaved: false,
    checklist: [
      { id: 'c4', label: 'Pre-book Mall Road solo hostel dorm', done: false },
      { id: 'c5', label: 'Check HRTC ISBT bus timings', done: false },
    ],
  },
];
