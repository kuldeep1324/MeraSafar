export type PinCategory = 'Food' | 'Hostel' | 'Transit' | 'Caution';

export interface MapPin {
  id: string;
  name: string;
  city: string;
  category: PinCategory;
  priceTag: string;
  note: string;
  verifiedBy: number;
  coordinates: string;
}
