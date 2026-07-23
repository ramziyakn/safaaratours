import { Service } from '../interfaces/service.interface';

export const SERVICES: Service[] = [
  {
    id: 1,
    icon: 'flight_takeoff',
    title: 'Flight Services',
    description: 'Affordable domestic and international flight bookings.',
    items: [
      'Domestic Flight Tickets',
      'International Flight Tickets',
      'One-way & Return Tickets',
      'Multi-city Bookings',
      'Low-cost Airline Deals',
      'Group Flight Bookings',
    ],
  },

  {
    id: 2,
    icon: 'badge',
    title: 'Visa Services',
    description: 'Complete visa assistance for major destinations.',
    items: [
      'UAE Visit Visa',
      'Schengen Visa',
      'UK Visa',
      'USA Visa',
      'Canada Visa',
      'Australia Visa',
      'Saudi Visit & Umrah Visa',
    ],
  },

  {
    id: 3,
    icon: 'travel_explore',
    title: 'Holiday Packages',
    description: 'Handpicked holiday packages around the world.',
    items: ['Dubai', 'Maldives', 'Thailand', 'Singapore', 'Malaysia', 'Bali', 'Europe', 'Kerala'],
  },

  {
    id: 4,
    icon: 'mosque',
    title: 'Religious Travel',
    description: 'Complete Umrah & Hajj travel solutions.',
    items: ['Umrah Packages', 'Hajj Assistance', 'Visa Processing', 'Hotel Booking', 'Transport'],
  },

  {
    id: 5,
    icon: 'hotel',
    title: 'Hotel Booking',
    description: 'Worldwide hotel reservations.',
    items: ['Luxury Resorts', 'Budget Hotels', 'Apartments', 'Villas'],
  },

  {
    id: 6,
    icon: 'directions_car',
    title: 'Transport',
    description: 'Comfortable travel transportation.',
    items: ['Airport Transfers', 'Car Rental', 'Chauffeur Service', 'Sightseeing Tours'],
  },

  {
    id: 7,
    icon: 'verified_user',
    title: 'Travel Insurance',
    description: 'Travel with complete peace of mind.',
    items: ['International Insurance', 'Medical Insurance', 'Student Insurance'],
  },

  {
    id: 8,
    icon: 'school',
    title: 'Education Services',
    description: 'Study abroad assistance.',
    items: ['Student Visa', 'Admission Guidance', 'Education Consultation'],
  },

  {
    id: 9,
    icon: 'business_center',
    title: 'Business Travel',
    description: 'Corporate travel management.',
    items: ['Corporate Ticketing', 'Business Visa', 'Conference Travel'],
  },

  {
    id: 10,
    icon: 'description',
    title: 'Document Services',
    description: 'Travel documentation assistance.',
    items: ['Passport Assistance', 'Renewal Guidance', 'Invitation Letter'],
  },

  {
    id: 11,
    icon: 'luggage',
    title: 'Travel Essentials',
    description: 'Everything you need before you fly.',
    items: ['Foreign Currency', 'International SIM', 'eSIM', 'Travel Accessories'],
  },

  {
    id: 12,
    icon: 'workspace_premium',
    title: 'Special Services',
    description: 'Customized premium travel experiences.',
    items: ['Customized Tours', 'Cruises', 'Adventure Tours', 'Wedding Planning'],
  },
];
