import type { VehicleMake } from '@/types/vehicle'

export const vehicleMakes: VehicleMake[] = [
  {
    id: 'bmw',
    name: 'BMW',
    slug: 'bmw',
    heroImage: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1200&q=80',
    description: 'From the G80 M3 to the F90 M5, Cypress Performance carries the finest aftermarket parts for BMW M cars. Precision fitment. Zero compromise.',
    models: [
      {
        id: 'bmw-m3',
        name: 'M3',
        slug: 'm3',
        generation: 'G80',
        years: [2021, 2022, 2023, 2024, 2025],
        trims: [
          { id: 'g80-base', name: 'Base', year: 2021 },
          { id: 'g80-comp', name: 'Competition', year: 2021 },
          { id: 'g80-xdrive', name: 'Competition xDrive', year: 2022 },
          { id: 'g80-touring', name: 'Touring', year: 2024 },
        ],
        heroImage: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80',
        description: 'The G80 M3 is the benchmark sports sedan. Shop our full catalog of carbon aero, suspension, and exhaust upgrades.',
      },
      {
        id: 'bmw-m4',
        name: 'M4',
        slug: 'm4',
        generation: 'G82',
        years: [2021, 2022, 2023, 2024, 2025],
        trims: [
          { id: 'g82-base', name: 'Base', year: 2021 },
          { id: 'g82-comp', name: 'Competition', year: 2021 },
          { id: 'g82-csl', name: 'CSL', year: 2022 },
        ],
        heroImage: 'https://images.unsplash.com/photo-1520031441872-265e4ff70366?w=800&q=80',
        description: 'The G82 M4 coupe redefined BMW\'s performance identity. Full aero, carbon fiber, and suspension parts available.',
      },
      {
        id: 'bmw-m5',
        name: 'M5',
        slug: 'm5',
        generation: 'F90',
        years: [2018, 2019, 2020, 2021, 2022, 2023],
        trims: [
          { id: 'f90-base', name: 'Base', year: 2018 },
          { id: 'f90-comp', name: 'Competition', year: 2018 },
        ],
        description: 'The F90 M5 — 600 hp, all-wheel drive, and a platform hungry for upgrades. Springs, brakes, and aero available.',
      },
    ],
  },
  {
    id: 'lamborghini',
    name: 'Lamborghini',
    slug: 'lamborghini',
    heroImage: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=1200&q=80',
    description: 'Elevate your Lamborghini with carbon aero, exhaust, and styling upgrades that match the supercar\'s level of engineering.',
    models: [
      {
        id: 'lamb-huracan',
        name: 'Huracán',
        slug: 'huracan',
        years: [2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
        trims: [
          { id: 'h-lp610', name: 'LP 610-4', year: 2014 },
          { id: 'h-lp580', name: 'LP 580-2', year: 2016 },
          { id: 'h-evo', name: 'EVO', year: 2019 },
          { id: 'h-sterrato', name: 'Sterrato', year: 2023 },
        ],
        heroImage: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&q=80',
      },
      {
        id: 'lamb-urus',
        name: 'Urus',
        slug: 'urus',
        years: [2019, 2020, 2021, 2022, 2023, 2024, 2025],
        trims: [
          { id: 'urus-base', name: 'Base', year: 2019 },
          { id: 'urus-s', name: 'Urus S', year: 2023 },
          { id: 'urus-pe', name: 'Performante', year: 2023 },
        ],
      },
    ],
  },
  {
    id: 'mclaren',
    name: 'McLaren',
    slug: 'mclaren',
    heroImage: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=1200&q=80',
    description: 'McLaren parts demand the same obsessive engineering as the cars themselves. We carry exhausts, aero, and upgrades for the Sports, Super, and Ultimate Series.',
    models: [
      {
        id: 'mc-720s',
        name: '720S',
        slug: '720s',
        years: [2017, 2018, 2019, 2020, 2021, 2022, 2023],
        trims: [
          { id: '720s-base', name: 'Base', year: 2017 },
          { id: '720s-perf', name: 'Performance', year: 2018 },
          { id: '720s-spider', name: 'Spider', year: 2019 },
        ],
        heroImage: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=800&q=80',
      },
      {
        id: 'mc-750lt',
        name: '750LT',
        slug: '750lt',
        years: [2023, 2024, 2025],
        trims: [
          { id: '750lt-coupe', name: 'Coupé', year: 2023 },
          { id: '750lt-spider', name: 'Spider', year: 2023 },
        ],
      },
    ],
  },
  {
    id: 'chevrolet',
    name: 'Corvette',
    slug: 'corvette',
    heroImage: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1200&q=80',
    description: 'The C8 Corvette is America\'s supercar. Unlock its full potential with Cypress Performance exhausts, aero, and suspension.',
    models: [
      {
        id: 'chev-c8',
        name: 'Corvette C8',
        slug: 'c8',
        generation: 'C8',
        years: [2020, 2021, 2022, 2023, 2024, 2025],
        trims: [
          { id: 'c8-stingray', name: 'Stingray', year: 2020 },
          { id: 'c8-z06', name: 'Z06', year: 2023 },
          { id: 'c8-e-ray', name: 'E-Ray', year: 2024 },
          { id: 'c8-zr1', name: 'ZR1', year: 2025 },
        ],
        heroImage: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&q=80',
      },
    ],
  },
  {
    id: 'porsche',
    name: 'Porsche',
    slug: 'porsche',
    heroImage: 'https://images.unsplash.com/photo-1562865064-4bf6d7295c54?w=1200&q=80',
    description: 'Porsche owners demand perfection. Shop track brake pads, suspension, and aero upgrades built to Porsche\'s exacting standards.',
    models: [
      {
        id: 'porsche-992',
        name: '911 (992)',
        slug: '911-992',
        generation: '992',
        years: [2020, 2021, 2022, 2023, 2024, 2025],
        trims: [
          { id: '992-carrera', name: 'Carrera', year: 2020 },
          { id: '992-s', name: 'Carrera S', year: 2020 },
          { id: '992-4s', name: 'Carrera 4S', year: 2020 },
          { id: '992-gt3', name: 'GT3', year: 2022 },
          { id: '992-gt3rs', name: 'GT3 RS', year: 2023 },
        ],
        heroImage: 'https://images.unsplash.com/photo-1562865064-4bf6d7295c54?w=800&q=80',
      },
      {
        id: 'porsche-cayenne',
        name: 'Cayenne',
        slug: 'cayenne',
        years: [2018, 2019, 2020, 2021, 2022, 2023, 2024],
        trims: [
          { id: 'cay-base', name: 'Base', year: 2018 },
          { id: 'cay-s', name: 'S', year: 2018 },
          { id: 'cay-gts', name: 'GTS', year: 2020 },
          { id: 'cay-turbo', name: 'Turbo GT', year: 2022 },
        ],
      },
    ],
  },
  {
    id: 'mercedes-amg',
    name: 'Mercedes-AMG',
    slug: 'mercedes-amg',
    heroImage: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=1200&q=80',
    description: 'Handcrafted performance. AMG parts from Cypress Performance maintain the brand\'s engineering ethos while elevating presence and capability.',
    models: [
      {
        id: 'amg-gt63',
        name: 'GT63',
        slug: 'gt63',
        years: [2019, 2020, 2021, 2022, 2023, 2024],
        trims: [
          { id: 'gt63-base', name: 'GT63', year: 2019 },
          { id: 'gt63-s', name: 'GT63 S', year: 2019 },
        ],
        heroImage: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&q=80',
      },
      {
        id: 'amg-c63',
        name: 'C63',
        slug: 'c63',
        years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
        trims: [
          { id: 'c63-base', name: 'C63', year: 2015 },
          { id: 'c63-s', name: 'C63 S', year: 2015 },
          { id: 'c63-s-hybrid', name: 'C63 S E Performance', year: 2023 },
        ],
      },
    ],
  },
  {
    id: 'audi',
    name: 'Audi RS',
    slug: 'audi',
    heroImage: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200&q=80',
    description: 'Audi RS models are built for drivers who want everyday usability without sacrificing track capability. Our RS parts selection matches that philosophy.',
    models: [
      {
        id: 'audi-rs6',
        name: 'RS6 Avant',
        slug: 'rs6-avant',
        years: [2020, 2021, 2022, 2023, 2024, 2025],
        trims: [
          { id: 'rs6-base', name: 'RS6', year: 2020 },
          { id: 'rs6-perf', name: 'RS6 Performance', year: 2023 },
        ],
        heroImage: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80',
      },
      {
        id: 'audi-rs3',
        name: 'RS3',
        slug: 'rs3',
        years: [2022, 2023, 2024, 2025],
        trims: [
          { id: 'rs3-sedan', name: 'Sedan', year: 2022 },
        ],
      },
    ],
  },
  {
    id: 'nissan',
    name: 'Nissan',
    slug: 'nissan',
    heroImage: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=1200&q=80',
    description: 'The GT-R R35 is a legend. Our coilover, aero, and brake packages are built for owners who plan to use every one of those 565 horses.',
    models: [
      {
        id: 'nissan-gtr',
        name: 'GT-R',
        slug: 'gt-r',
        generation: 'R35',
        years: [2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
        trims: [
          { id: 'gtr-base', name: 'Premium', year: 2009 },
          { id: 'gtr-bs', name: 'Black Edition', year: 2012 },
          { id: 'gtr-nismo', name: 'NISMO', year: 2014 },
          { id: 'gtr-50', name: '50th Anniversary', year: 2019 },
        ],
        heroImage: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=800&q=80',
      },
    ],
  },
]

export function getMakeBySlug(slug: string): VehicleMake | undefined {
  return vehicleMakes.find((m) => m.slug === slug)
}

export function getModelBySlug(makeSlug: string, modelSlug: string) {
  const make = getMakeBySlug(makeSlug)
  return make?.models.find((m) => m.slug === modelSlug)
}
