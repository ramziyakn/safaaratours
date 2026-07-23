import { Component } from '@angular/core';

@Component({
  selector: 'app-why-choose-us',
  imports: [],
  templateUrl: './why-choose-us.html',
  styleUrl: './why-choose-us.scss',
})
export class WhyChooseUs {
  features = [
    {
      icon: '✈️',
      title: 'Curated Tour Packages',
      description:
        'Carefully planned domestic and international tours for unforgettable experiences.',
    },

    {
      icon: '💰',
      title: 'Best Price Guarantee',
      description: 'Affordable pricing with no hidden costs and excellent value for every trip.',
    },

    {
      icon: '🛡️',
      title: 'Safe & Secure Booking',
      description:
        'Reliable booking process backed by trusted travel partners and secure payments.',
    },

    {
      icon: '🎧',
      title: '24/7 Customer Support',
      description:
        'Friendly assistance before, during, and after your journey whenever you need it.',
    },
  ];
}
