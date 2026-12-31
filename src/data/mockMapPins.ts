import { MapPin } from '../types/mapPin';

export const MOCK_MAP_PINS: MapPin[] = [
  {
    id: 'pin-1',
    name: 'Bapu Ki Kutia (Freeganj)',
    city: 'Ujjain',
    category: 'Food',
    priceTag: '₹120 Thali',
    note: 'Hygienic veg thali, safe for solo travelers, quick service.',
    verifiedBy: 48,
    coordinates: '23.1765° N, 75.7885° E',
  },
  {
    id: 'pin-2',
    name: 'Zostel / Old Manali Dorms',
    city: 'Manali',
    category: 'Hostel',
    priceTag: '₹450/night',
    note: 'Clean lockers, good Wi-Fi, 24/7 caretaker, solo-female friendly.',
    verifiedBy: 62,
    coordinates: '32.2574° N, 77.1749° E',
  },
  {
    id: 'pin-3',
    name: 'Shimla ISBT HRTC Stand',
    city: 'Shimla',
    category: 'Transit',
    priceTag: '₹30 to Mall Rd',
    note: 'Take government HRTC bus from bay 4 instead of private cabs.',
    verifiedBy: 39,
    coordinates: '31.0956° N, 77.1477° E',
  },
  {
    id: 'pin-4',
    name: 'Mahakal Gate 1 Touts Zone',
    city: 'Ujjain',
    category: 'Caution',
    priceTag: 'Scam Alert',
    note: 'Avoid agents offering ₹1,000 VIP darshan. Use official queue only.',
    verifiedBy: 74,
    coordinates: '23.1828° N, 75.7682° E',
  },
];
