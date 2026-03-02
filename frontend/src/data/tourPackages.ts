export interface TourPackage {
  id: string;
  name: string;
  category: string;
  duration: string;
  pricePerPerson: number;
  places: string[];
  inclusions: string[];
  highlights: string[];
  image?: string;
}

export const packageCategories = [
  'Honeymoon',
  'Family',
  'Group',
  'Budget',
  'Luxury',
  'Adventure',
  'Winter',
  'Houseboat',
];

export const tourPackages: TourPackage[] = [
  {
    id: 'honeymoon-special',
    name: 'Kashmir Honeymoon Special',
    category: 'Honeymoon',
    duration: '5 Nights / 6 Days',
    pricePerPerson: 18500,
    places: ['Srinagar', 'Gulmarg', 'Pahalgam', 'Sonmarg'],
    inclusions: [
      'Deluxe hotel accommodation',
      'Daily breakfast & dinner',
      'Private cab for all transfers',
      'Shikara ride on Dal Lake',
      'Gondola ride in Gulmarg',
      'All sightseeing as per itinerary',
    ],
    highlights: [
      'Romantic Shikara ride',
      'Candlelight dinner',
      'Flower bed decoration',
      'Scenic mountain views',
    ],
  },
  {
    id: 'family-delight',
    name: 'Kashmir Family Delight',
    category: 'Family',
    duration: '6 Nights / 7 Days',
    pricePerPerson: 16500,
    places: ['Srinagar', 'Gulmarg', 'Pahalgam', 'Doodhpathri'],
    inclusions: [
      'Comfortable hotel stays',
      'All meals included',
      'Private vehicle for family',
      'Entry tickets to gardens',
      'Professional guide',
      'Airport transfers',
    ],
    highlights: [
      'Family-friendly activities',
      'Mughal Gardens tour',
      'Horse riding in Pahalgam',
      'Safe and comfortable travel',
    ],
  },
  {
    id: 'group-adventure',
    name: 'Kashmir Group Adventure',
    category: 'Group',
    duration: '5 Nights / 6 Days',
    pricePerPerson: 14500,
    places: ['Srinagar', 'Gulmarg', 'Pahalgam', 'Sonmarg'],
    inclusions: [
      'Standard hotel accommodation',
      'Breakfast & dinner',
      'Shared transport',
      'Group activities',
      'Sightseeing tours',
    ],
    highlights: [
      'Perfect for groups of 8+',
      'Adventure activities',
      'Group discounts available',
      'Memorable experiences',
    ],
  },
  {
    id: 'budget-kashmir',
    name: 'Budget Kashmir Tour',
    category: 'Budget',
    duration: '4 Nights / 5 Days',
    pricePerPerson: 11500,
    places: ['Srinagar', 'Gulmarg', 'Pahalgam'],
    inclusions: [
      'Budget hotel stays',
      'Daily breakfast',
      'Shared cab transfers',
      'Basic sightseeing',
    ],
    highlights: [
      'Affordable pricing',
      'Essential Kashmir experience',
      'Value for money',
      'No hidden costs',
    ],
  },
  {
    id: 'luxury-kashmir',
    name: 'Luxury Kashmir Experience',
    category: 'Luxury',
    duration: '7 Nights / 8 Days',
    pricePerPerson: 35000,
    places: ['Srinagar', 'Gulmarg', 'Pahalgam', 'Sonmarg', 'Yusmarg'],
    inclusions: [
      '5-star hotel accommodation',
      'All meals with premium dining',
      'Luxury vehicle with chauffeur',
      'Houseboat stay (1 night)',
      'Helicopter ride (optional)',
      'Personal concierge service',
    ],
    highlights: [
      'Premium luxury experience',
      'Exclusive locations',
      'Personalized service',
      'VIP treatment throughout',
    ],
  },
  {
    id: 'adventure-package',
    name: 'Kashmir Adventure Package',
    category: 'Adventure',
    duration: '6 Nights / 7 Days',
    pricePerPerson: 19500,
    places: ['Gulmarg', 'Pahalgam', 'Sonmarg', 'Aru Valley'],
    inclusions: [
      'Adventure-friendly accommodation',
      'All meals',
      'Trekking equipment',
      'Professional guide',
      'Adventure activities',
      'Safety gear',
    ],
    highlights: [
      'Trekking in Aru Valley',
      'Skiing in Gulmarg (winter)',
      'River rafting',
      'Mountain biking',
    ],
  },
  {
    id: 'winter-snow',
    name: 'Winter Snow Tour',
    category: 'Winter',
    duration: '5 Nights / 6 Days',
    pricePerPerson: 20500,
    places: ['Srinagar', 'Gulmarg', 'Pahalgam', 'Sonmarg'],
    inclusions: [
      'Heated hotel rooms',
      'All meals with Kahwa',
      'Winter clothing rental',
      'Snow activities',
      'Private cab',
    ],
    highlights: [
      'Snow-covered landscapes',
      'Skiing & snowboarding',
      'Igloo experience',
      'Winter photography',
    ],
  },
  {
    id: 'houseboat-experience',
    name: 'Houseboat & Dal Lake Experience',
    category: 'Houseboat',
    duration: '4 Nights / 5 Days',
    pricePerPerson: 17500,
    places: ['Srinagar', 'Dal Lake', 'Nigeen Lake', 'Mughal Gardens'],
    inclusions: [
      'Deluxe houseboat stay (2 nights)',
      'Hotel stay (2 nights)',
      'All meals',
      'Shikara rides',
      'Garden visits',
    ],
    highlights: [
      'Authentic houseboat living',
      'Floating market visit',
      'Sunset Shikara rides',
      'Traditional Kashmiri hospitality',
    ],
  },
];
