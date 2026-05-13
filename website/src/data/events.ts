import type { Event } from '@/types/event'

export const events: Event[] = [
  {
    id: 'evt_001',
    slug: 'cypress-track-day-willow-springs-2026',
    title: 'Cypress Track Day — Willow Springs International',
    type: 'track-day',
    date: '2026-06-14',
    endDate: '2026-06-15',
    location: 'Rosamond, CA',
    venue: 'Willow Springs International Raceway',
    address: '3500 75th St W, Rosamond, CA 93560',
    heroImage: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=1200&q=80',
    description: 'Two full days on the Big Track at Willow Springs — one of the most driver-demanding road courses in the country. Open to all skill levels. Run groups from novice to advanced. Dedicated track instructors available. Cypress Performance will be onsite with a parts and merchandise pop-up, tech support, and an on-track media package.',
    price: 495,
    capacity: 60,
    registrationUrl: '#', // TODO: link to registration platform
    isFeatured: true,
    tags: ['track-day', 'California', 'Willow Springs', 'open-lapping'],
  },
  {
    id: 'evt_002',
    slug: 'socal-car-meet-cypress-july-2026',
    title: 'SoCal Car Meet × Cypress Performance',
    type: 'meetup',
    date: '2026-07-19',
    location: 'Los Angeles, CA',
    venue: 'TBD — LA Area',
    heroImage: 'https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?w=1200&q=80',
    description: 'A curated evening meet featuring invited builds from the Cypress family, vendor pop-ups, new product reveals, and Cypress Racing merch drops. Exclusive entry — RSVP required. All high-performance vehicles welcome. Dress code: come as you are, bring your best car.',
    price: 0,
    capacity: 150,
    registrationUrl: '#',
    isFeatured: true,
    tags: ['meet', 'Los Angeles', 'SoCal', 'cars', 'nighttime'],
  },
  {
    id: 'evt_003',
    slug: 'new-parts-drop-august-2026',
    title: 'New Arrival Drop — Carbon Aero & Exhaust Collection',
    type: 'launch',
    date: '2026-08-01',
    location: 'Online — CypressPerformance.com',
    heroImage: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1200&q=80',
    description: 'A new wave of carbon fiber aero components, titanium exhaust systems, and one exclusive limited-run piece drops August 1st. Email list subscribers get 24-hour early access and a first-purchase discount. Sign up for the newsletter to get your spot.',
    isFeatured: false,
    tags: ['drop', 'online', 'carbon', 'exhaust', 'limited'],
  },
  {
    id: 'evt_004',
    slug: 'cypress-invitational-show-sept-2026',
    title: 'Cypress Invitational — Annual Show & Showcase',
    type: 'show',
    date: '2026-09-20',
    endDate: '2026-09-21',
    location: 'Newport Beach, CA',
    venue: 'Newport Beach Civic Center',
    heroImage: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=1200&q=80',
    description: 'The Cypress Invitational is our flagship annual automotive gathering. By invitation only, the show features 100+ of the finest builds in the country across all categories — supercar, track car, street performance, and luxury. Cypress Performance and Cypress Racing Co. will both have presences on the show floor.',
    price: 0,
    capacity: 500,
    registrationUrl: '#',
    isFeatured: true,
    tags: ['show', 'Newport Beach', 'invitational', 'annual', 'luxury'],
  },
  {
    id: 'evt_005',
    slug: 'cypress-merch-drop-fall-2026',
    title: 'Fall Merch Drop — Cypress Racing Apparel',
    type: 'sale',
    date: '2026-10-10',
    location: 'Online — CypressPerformance.com',
    heroImage: 'https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=1200&q=80',
    description: 'The Fall 2026 merch collection drops October 10th. New colorways, limited-edition graphics, and first look at the Cypress Racing Co. collaboration pieces. Email subscribers get first access.',
    isFeatured: false,
    tags: ['merch', 'apparel', 'drop', 'online', 'fall'],
  },
]

export function getFeaturedEvents(): Event[] {
  return events.filter((e) => e.isFeatured)
}

export function getUpcomingEvents(): Event[] {
  const today = new Date().toISOString().split('T')[0]
  return events.filter((e) => e.date >= today).sort((a, b) => a.date.localeCompare(b.date))
}
