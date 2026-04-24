export interface Car {
  id: number;
  name: string;
  brand: string;
  price: number;
  image: string;
  fuel: 'Petrol' | 'Diesel' | 'Electric' | 'Hybrid';
  transmission: 'Manual' | 'Automatic';
  mileage: string;
  engine: string;
  year: number;
  color: string;
  seats: number;
  featured: boolean;
  description: string;
  specs: {
    power: string;
    torque: string;
    topSpeed: string;
    acceleration: string;
    bootSpace: string;
    safetyRating: string;
  };
  gallery: string[];
}

export const cars: Car[] = [
  {
    id: 1,
    name: 'Fortuner',
    brand: 'Toyota',
    price: 3500000,
    image: '/images/car1.jpg',
    fuel: 'Diesel',
    transmission: 'Automatic',
    mileage: '14.6 km/l',
    engine: '2755 cc',
    year: 2024,
    color: 'Pearl White',
    seats: 7,
    featured: true,
    description: 'The Toyota Fortuner is a mid-size SUV manufactured by Toyota. It is a true embodiment of power, style, and sophistication. With its imposing stance and muscular design, the Fortuner commands attention on every road. Its advanced 4WD system and powerful diesel engine make it capable of conquering any terrain.',
    specs: {
      power: '204 HP',
      torque: '500 Nm',
      topSpeed: '190 km/h',
      acceleration: '0-100 in 11.2s',
      bootSpace: '296 Litres',
      safetyRating: '5 Star NCAP',
    },
    gallery: ['/images/car1.jpg', '/images/car1.jpg', '/images/car1.jpg'],
  },
  {
    id: 2,
    name: 'Creta',
    brand: 'Hyundai',
    price: 1800000,
    image: '/images/car2.jpg',
    fuel: 'Petrol',
    transmission: 'Automatic',
    mileage: '18.4 km/l',
    engine: '1497 cc',
    year: 2024,
    color: 'Fiery Red',
    seats: 5,
    featured: true,
    description: 'The Hyundai Creta is a compact SUV that redefines the segment with its bold design, advanced technology, and superior comfort. It offers a perfect blend of performance and efficiency, making it ideal for both city drives and highway cruising.',
    specs: {
      power: '157 HP',
      torque: '253 Nm',
      topSpeed: '180 km/h',
      acceleration: '0-100 in 9.8s',
      bootSpace: '433 Litres',
      safetyRating: '5 Star NCAP',
    },
    gallery: ['/images/car2.jpg', '/images/car2.jpg', '/images/car2.jpg'],
  },
  {
    id: 3,
    name: 'Nexon EV',
    brand: 'Tata',
    price: 1600000,
    image: '/images/car3.jpg',
    fuel: 'Electric',
    transmission: 'Automatic',
    mileage: '437 km range',
    engine: 'Electric Motor',
    year: 2024,
    color: 'Midnight Black',
    seats: 5,
    featured: true,
    description: 'The Tata Nexon EV is India\'s best-selling electric car, offering a perfect combination of zero-emission driving and SUV capabilities. With its advanced battery technology and connected car features, it represents the future of mobility.',
    specs: {
      power: '143 HP',
      torque: '250 Nm',
      topSpeed: '120 km/h',
      acceleration: '0-100 in 9.9s',
      bootSpace: '350 Litres',
      safetyRating: '5 Star NCAP',
    },
    gallery: ['/images/car3.jpg', '/images/car3.jpg', '/images/car3.jpg'],
  },
  {
    id: 4,
    name: 'Swift',
    brand: 'Maruti',
    price: 900000,
    image: '/images/car4.jpg',
    fuel: 'Petrol',
    transmission: 'Manual',
    mileage: '25.2 km/l',
    engine: '1197 cc',
    year: 2024,
    color: 'Premium Silver',
    seats: 5,
    featured: false,
    description: 'The Maruti Swift is India\'s favorite hatchback, known for its peppy performance, fuel efficiency, and stylish design. Its lightweight chassis and responsive steering make every drive enjoyable.',
    specs: {
      power: '90 HP',
      torque: '113 Nm',
      topSpeed: '165 km/h',
      acceleration: '0-100 in 12.5s',
      bootSpace: '268 Litres',
      safetyRating: '3 Star NCAP',
    },
    gallery: ['/images/car4.jpg', '/images/car4.jpg', '/images/car4.jpg'],
  },
  {
    id: 5,
    name: 'Thar',
    brand: 'Mahindra',
    price: 1600000,
    image: '/images/car5.jpg',
    fuel: 'Diesel',
    transmission: 'Manual',
    mileage: '15.2 km/l',
    engine: '2184 cc',
    year: 2024,
    color: 'Galaxy Blue',
    seats: 4,
    featured: true,
    description: 'The Mahindra Thar is an iconic off-road SUV that combines rugged capability with modern comfort. Born to conquer trails, the new Thar offers advanced 4x4 technology, a refined cabin, and unmistakable road presence.',
    specs: {
      power: '130 HP',
      torque: '300 Nm',
      topSpeed: '155 km/h',
      acceleration: '0-100 in 13.2s',
      bootSpace: '220 Litres',
      safetyRating: '4 Star NCAP',
    },
    gallery: ['/images/car5.jpg', '/images/car5.jpg', '/images/car5.jpg'],
  },
  {
    id: 6,
    name: 'Seltos',
    brand: 'Kia',
    price: 1500000,
    image: '/images/car6.jpg',
    fuel: 'Petrol',
    transmission: 'Automatic',
    mileage: '17.8 km/l',
    engine: '1497 cc',
    year: 2024,
    color: 'Gravity Grey',
    seats: 5,
    featured: false,
    description: 'The Kia Seltos is a feature-packed compact SUV that offers premium design, advanced technology, and a comfortable ride. With its bold styling and loaded feature list, it stands out in the competitive SUV segment.',
    specs: {
      power: '157 HP',
      torque: '253 Nm',
      topSpeed: '185 km/h',
      acceleration: '0-100 in 10.1s',
      bootSpace: '433 Litres',
      safetyRating: '5 Star NCAP',
    },
    gallery: ['/images/car6.jpg', '/images/car6.jpg', '/images/car6.jpg'],
  },
  {
    id: 7,
    name: 'City',
    brand: 'Honda',
    price: 1200000,
    image: '/images/car7.jpg',
    fuel: 'Petrol',
    transmission: 'Automatic',
    mileage: '18.4 km/l',
    engine: '1498 cc',
    year: 2024,
    color: 'Platinum White',
    seats: 5,
    featured: false,
    description: 'The Honda City is a benchmark sedan that combines elegant design, refined performance, and advanced safety features. Its spacious cabin and smooth CVT transmission make it perfect for comfortable daily commuting.',
    specs: {
      power: '121 HP',
      torque: '145 Nm',
      topSpeed: '180 km/h',
      acceleration: '0-100 in 10.8s',
      bootSpace: '506 Litres',
      safetyRating: '5 Star NCAP',
    },
    gallery: ['/images/car7.jpg', '/images/car7.jpg', '/images/car7.jpg'],
  },
  {
    id: 8,
    name: 'Hector',
    brand: 'MG',
    price: 1700000,
    image: '/images/car8.jpg',
    fuel: 'Petrol',
    transmission: 'Automatic',
    mileage: '16.8 km/l',
    engine: '1451 cc',
    year: 2024,
    color: 'Starry White',
    seats: 5,
    featured: false,
    description: 'The MG Hector is a connected SUV that brings together cutting-edge technology and spacious comfort. With its 14-inch HD touchscreen, AI-powered features, and panoramic sunroof, it offers a truly modern driving experience.',
    specs: {
      power: '170 HP',
      torque: '350 Nm',
      topSpeed: '190 km/h',
      acceleration: '0-100 in 10.5s',
      bootSpace: '587 Litres',
      safetyRating: '5 Star NCAP',
    },
    gallery: ['/images/car8.jpg', '/images/car8.jpg', '/images/car8.jpg'],
  },
  {
    id: 9,
    name: 'Kiger',
    brand: 'Renault',
    price: 800000,
    image: '/images/car9.jpg',
    fuel: 'Petrol',
    transmission: 'Manual',
    mileage: '20.5 km/l',
    engine: '999 cc',
    year: 2024,
    color: 'Caspian Blue',
    seats: 5,
    featured: false,
    description: 'The Renault Kiger is a stylish and affordable compact SUV that delivers exceptional value. With its turbo engine option, modern design, and impressive fuel efficiency, it\'s perfect for first-time SUV buyers.',
    specs: {
      power: '100 HP',
      torque: '160 Nm',
      topSpeed: '160 km/h',
      acceleration: '0-100 in 12.8s',
      bootSpace: '405 Litres',
      safetyRating: '4 Star NCAP',
    },
    gallery: ['/images/car9.jpg', '/images/car9.jpg', '/images/car9.jpg'],
  },
  {
    id: 10,
    name: 'Taigun',
    brand: 'Volkswagen',
    price: 1400000,
    image: '/images/car9.jpg',
    fuel: 'Petrol',
    transmission: 'Automatic',
    mileage: '19.2 km/l',
    engine: '1498 cc',
    year: 2024,
    color: 'Deep Ocean Blue',
    seats: 5,
    featured: false,
    description: 'The Volkswagen Taigun brings German engineering to the compact SUV segment. With its solid build quality, refined TSI engine, and engaging driving dynamics, it offers a premium European driving experience.',
    specs: {
      power: '150 HP',
      torque: '250 Nm',
      topSpeed: '195 km/h',
      acceleration: '0-100 in 9.2s',
      bootSpace: '385 Litres',
      safetyRating: '5 Star NCAP',
    },
    gallery: ['/images/car9.jpg', '/images/car9.jpg', '/images/car9.jpg'],
  },
];

export const brands = [...new Set(cars.map(car => car.brand))].sort();
export const fuelTypes = ['Petrol', 'Diesel', 'Electric', 'Hybrid'];
export const transmissionTypes = ['Manual', 'Automatic'];
export const priceRanges = [
  { label: 'Under ₹10 Lakh', min: 0, max: 1000000 },
  { label: '₹10 - ₹15 Lakh', min: 1000000, max: 1500000 },
  { label: '₹15 - ₹20 Lakh', min: 1500000, max: 2000000 },
  { label: '₹20 - ₹30 Lakh', min: 2000000, max: 3000000 },
  { label: 'Above ₹30 Lakh', min: 3000000, max: Infinity },
];

export function formatPrice(price: number): string {
  if (price >= 10000000) {
    return `₹${(price / 10000000).toFixed(2)} Cr`;
  } else if (price >= 100000) {
    return `₹${(price / 100000).toFixed(2)} Lakh`;
  } else {
    return `₹${price.toLocaleString('en-IN')}`;
  }
}
