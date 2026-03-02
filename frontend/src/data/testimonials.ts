export interface Testimonial {
  id: string;
  name: string;
  location: string;
  review: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Rajesh & Priya Sharma',
    location: 'Mumbai, Maharashtra',
    review: 'Our honeymoon in Kashmir was absolutely magical! Kashmir Vibes made everything perfect - from the romantic Shikara ride to the cozy houseboat stay. The team was professional and caring throughout our journey.',
    rating: 5,
  },
  {
    id: 'test-2',
    name: 'Amit Patel Family',
    location: 'Ahmedabad, Gujarat',
    review: 'We had an amazing family vacation with Kashmir Vibes. The itinerary was well-planned, hotels were comfortable, and our guide was knowledgeable. Our kids loved the horse riding in Pahalgam!',
    rating: 5,
  },
  {
    id: 'test-3',
    name: 'Sneha Reddy',
    location: 'Hyderabad, Telangana',
    review: 'Best travel agency for Kashmir! They handled everything professionally and the pricing was transparent. The winter snow tour exceeded all our expectations. Highly recommended!',
    rating: 5,
  },
  {
    id: 'test-4',
    name: 'Vikram Singh',
    location: 'Delhi, NCR',
    review: 'Kashmir Vibes provided excellent service from start to finish. Their local expertise really showed in the hidden gems they took us to. The adventure package was thrilling and safe!',
    rating: 5,
  },
  {
    id: 'test-5',
    name: 'Meera & Arjun',
    location: 'Bangalore, Karnataka',
    review: 'Our Kashmir trip was a dream come true! The team at Kashmir Vibes was responsive, helpful, and made sure we had the best experience. The Dal Lake houseboat stay was unforgettable.',
    rating: 5,
  },
  {
    id: 'test-6',
    name: 'Gupta Family',
    location: 'Pune, Maharashtra',
    review: 'Wonderful experience with Kashmir Vibes! They customized our tour perfectly for our family needs. Great value for money and exceptional hospitality. Will definitely book again!',
    rating: 5,
  },
];
