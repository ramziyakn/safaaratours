import { Component } from '@angular/core';
import { PackageCard } from '../../../shared/package-card/package-card';

@Component({
  selector: 'app-featured-packages',
  imports: [PackageCard],
  templateUrl: './featured-packages.html',
  styleUrl: './featured-packages.scss',
})
export class FeaturedPackages {
  packages = [
    {
      id: 1,
      title: 'Dubai Luxury Escape',
      location: 'Dubai, UAE',
      image: '/images/packages/dubai.jpg',
      duration: '5 Days / 4 Nights',
      people: '2-6',
      price: 39999,
      originalPrice: 49999,
      rating: 4.9,
      inclusions: [
        'Return Flight',

        '4★ Hotel',

        'Breakfast',

        'Airport Transfer',

        'Desert Safari',

        'Half-day City Tour',
      ],
    },

    {
      id: 2,
      title: 'Maldives Paradise',
      location: 'Maldives',
      image: '/images/packages/maldives.jpg',
      duration: '4 Days / 3 Nights',
      people: '2',
      price: 54999,
      originalPrice: 64999,
      rating: 5,
      inclusions: [
        'Return Flight',

        '4★ Hotel',

        'Breakfast',

        'Airport Transfer',

        'Desert Safari',

        'Half-day City Tour',
      ],
    },

    {
      id: 3,
      title: 'Bali Adventure',
      location: 'Indonesia',
      image: '/images/packages/bali.jpg',
      duration: '6 Days / 5 Nights',
      people: '2-8',
      price: 45999,
      originalPrice: 52999,
      rating: 4.8,
      inclusions: [
        'Return Flight',

        '4★ Hotel',

        'Breakfast',

        'Airport Transfer',

        'Desert Safari',

        'Half-day City Tour',
      ],
    },
  ];
}
