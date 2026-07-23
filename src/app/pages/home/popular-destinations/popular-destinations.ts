import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Destination } from '../../../interfaces/destination.interface';
import { DestinationCard } from '../../../shared/destination-card/destination-card';

@Component({
  selector: 'app-popular-destinations',
  imports: [CommonModule, DestinationCard],
  templateUrl: './popular-destinations.html',
  styleUrl: './popular-destinations.scss',
})
export class PopularDestinations {
  destinations: Destination[] = [
    {
      id: 1,
      name: 'Dubai',
      country: 'UAE',
      image: '/images/destinations/dubai.jpg',
      price: 35999,
      rating: 5,
      description: 'Luxury shopping, desert adventures and iconic skylines.',

      category: 'International',
    },

    {
      id: 2,
      name: 'Maldives',
      country: 'Maldives',
      image: '/images/destinations/maldives.jpg',
      price: 54999,
      rating: 5,
      description: 'Crystal-clear lagoons and overwater villas.',

      category: 'International',
    },

    {
      id: 3,
      name: 'Bali',
      country: 'Indonesia',
      image: '/images/destinations/bali.jpg',
      price: 45999,
      rating: 5,
      description: 'Tropical beaches, temples and lush rice terraces.',

      category: 'International',
    },

    {
      id: 4,
      name: 'Thailand',
      country: 'Thailand',
      image: '/images/destinations/thailand.jpg',
      price: 35999,
      rating: 5,
      description: 'A futuristic city with unforgettable attractions.',

      category: 'International',
    },

    {
      id: 5,
      name: 'Kashmir',
      country: 'India',
      image: '/images/destinations/kashmir.jpg',
      price: 29999,
      rating: 5,
      description: 'Island escapes, nightlife and cultural experiences.',

      category: 'Domestic',
    },

    {
      id: 6,
      name: 'Singapore',
      country: 'Singapore',
      image: '/images/destinations/singapore.jpg',
      price: 30999,
      rating: 5,
      description: 'Snow-capped mountains and breathtaking valleys.',

      category: 'International',
    },
  ];
}
