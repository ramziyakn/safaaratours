export interface Destination {
  id: number;

  name: string;

  image: string;

  country: string;

  price: number;
  description: string;
  rating: number;
  category: 'International' | 'Domestic';
}
