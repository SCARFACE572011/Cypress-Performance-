import type { Build } from '@/types/build'

export const builds: Build[] = [
  {
    id: 'build_001',
    slug: 'project-obsidian',
    title: 'Project Obsidian — G80 M3 Full Aero Build',
    vehicle: '2023 BMW M3 Competition G80',
    make: 'BMW',
    model: 'M3',
    year: 2023,
    owner: 'Team Cypress',
    heroImage: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1400&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80',
      'https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?w=800&q=80',
      'https://images.unsplash.com/photo-1520031441872-265e4ff70366?w=800&q=80',
    ],
    excerpt: 'A blacked-out G80 M3 built for canyon roads and weekend track days. Full Cypress aero kit, KW coilovers, and a custom exhaust note that turns heads.',
    story: 'Project Obsidian started with a simple question: what would the perfect daily-driven track car look like? The answer was a G80 M3 Competition stripped of excess and layered with purpose-built components from our carbon fiber aero line. Every part serves a function. The front lip generates downforce. The vented hood evacuates heat from the S58. The KW coilovers tighten the chassis without destroying the ride for everyday driving. The result is a car that performs identically on the street and on lap 15 of a track day.',
    products: [
      { productId: 'prod_001', productName: 'BMW G80 M3 Carbon Front Lip', role: 'Front aero / downforce' },
      { productId: 'prod_010', productName: 'BMW G82 M4 Carbon Vented Hood', role: 'Heat extraction / weight reduction' },
      { productId: 'prod_005', productName: 'BMW F90 M5 Lowering Springs', role: 'Ride height / handling' },
    ],
    tags: ['BMW', 'M3', 'G80', 'carbon', 'street', 'track', 'aero'],
    publishDate: '2025-03-15',
    isFeatured: true,
    horsepower: 510,
    modifications: [
      'Cypress Performance Carbon Front Lip',
      'Cypress Performance Vented Carbon Hood',
      'KW V3 Coilovers',
      'Cylinder 1 custom catback exhaust',
      'HRE P101 19x9.5 / 20x11 in Frozen Dark Smoke',
      'Michelin Pilot Sport Cup 2 Connect',
      'Carbuyer carbon mirror caps',
    ],
  },
  {
    id: 'build_002',
    slug: 'c8-track-weapon',
    title: 'C8 Track Weapon — Corvette Built for Lap Times',
    vehicle: '2022 Chevrolet Corvette C8 Z51',
    make: 'Chevrolet',
    model: 'Corvette C8',
    year: 2022,
    owner: 'Alex M.',
    heroImage: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1400&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&q=80',
      'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&q=80',
    ],
    excerpt: 'An Elkhart Lake Blue C8 transformed into a Midwest track day weapon with a titanium exhaust that sounds as good as its lap times look.',
    story: 'This C8 belongs to Alex, a surgeon who spends his weekends chasing PRs at Road America and Gingerman. The build philosophy was simple: add only what matters for lap time. The Cypress titanium cat-back saves 18 lbs and delivers exactly the sound this mid-engine platform deserves. Combined with upgraded brake pads, a coilover package, and a proper brake fluid flush, the car now outperforms C8 Z06s running stock components.',
    products: [
      { productId: 'prod_002', productName: 'C8 Corvette Titanium Exhaust', role: 'Sound / weight reduction' },
    ],
    tags: ['Corvette', 'C8', 'track', 'exhaust', 'titanium', 'track-day'],
    publishDate: '2025-01-22',
    isFeatured: true,
    horsepower: 495,
    modifications: [
      'Cypress Performance Titanium Cat-Back Exhaust',
      'EBC Yellowstuff brake pads',
      'Hawk brake fluid',
      'Stainless braided brake lines',
      'Forgeline GA1R 19x11 / 20x13',
      'Michelin Pilot Sport 4S',
    ],
  },
  {
    id: 'build_003',
    slug: 'huracan-presence',
    title: 'Huracán Presence — Full Carbon Aero Package',
    vehicle: '2021 Lamborghini Huracán EVO',
    make: 'Lamborghini',
    model: 'Huracán',
    year: 2021,
    owner: 'David K.',
    heroImage: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=1400&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&q=80',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    ],
    excerpt: 'A white Huracán EVO given a complete carbon fiber transformation — side skirts, front spoiler, engine bay strut bar, and a set of Novitec wheels that finish the look.',
    story: 'When David brought his white Huracán EVO to us, he had one request: make it look like it belongs on a race circuit without touching the mechanicals. The Cypress carbon fiber side skirts were the anchor piece — their perfect bodyline transition between front bumper and rear quarter created the visual foundation for the rest of the build. We added a carbon front spoiler lip, carbon mirror caps, and a carbon engine bay strut bar visible through the glass rear hatch. The Novitec NF4 wheels in silver bring the contrast back to the white paint and make every detail pop.',
    products: [
      { productId: 'prod_003', productName: 'Lamborghini Huracán Carbon Side Skirts', role: 'Full body aero / visual transformation' },
    ],
    tags: ['Lamborghini', 'Huracán', 'EVO', 'carbon', 'aero', 'supercar'],
    publishDate: '2024-11-08',
    isFeatured: true,
    modifications: [
      'Cypress Performance Carbon Side Skirts',
      'Cypress Performance Carbon Front Lip',
      'Carbon mirror caps',
      'Carbon engine bay strut bar',
      'Novitec NF4 21x9 / 21x12.5 in Silver',
      'Pirelli P Zero Corsa',
    ],
  },
  {
    id: 'build_004',
    slug: 'cypress-daily-amg',
    title: 'Refined GT — AMG GT63 S Daily Driver Build',
    vehicle: '2022 Mercedes-AMG GT63 S',
    make: 'Mercedes-AMG',
    model: 'GT63',
    year: 2022,
    owner: 'Team Cypress',
    heroImage: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=1400&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&q=80',
    ],
    excerpt: 'A Obsidian Black GT63 S built for refined daily driving — subtle aero, a carbon diffuser, and AMG Performance exhaust that stays civilized until you need it not to be.',
    story: 'This build proves that performance and daily livability aren\'t mutually exclusive. The GT63 S already has 630 hp from the factory — we focused on presence and detail rather than adding power. The Cypress carbon fiber rear diffuser sharpens the car\'s stance without looking aftermarket. Paired with a set of 22-inch HRE wheels and AMG Performance exhaust, the result is a car that reads as factory from 10 feet away and makes every valet do a double take.',
    products: [
      { productId: 'prod_008', productName: 'Mercedes-AMG GT63 Carbon Diffuser', role: 'Rear aero / presence' },
    ],
    tags: ['AMG', 'GT63', 'daily', 'carbon', 'diffuser', 'subtle'],
    publishDate: '2024-09-30',
    isFeatured: false,
    horsepower: 630,
    modifications: [
      'Cypress Performance Carbon Rear Diffuser',
      'AMG Performance Exhaust (factory option)',
      'HRE P106SC 22x9 / 22x10.5 in Polished',
      'Continental SportContact 7',
      'Carbon mirror covers',
    ],
  },
]

export function getFeaturedBuilds(): Build[] {
  return builds.filter((b) => b.isFeatured)
}

export function getBuildBySlug(slug: string): Build | undefined {
  return builds.find((b) => b.slug === slug)
}
