/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Ride } from './types';

export const LOCATIONS = [
  'GCUF (Government College University Faisalabad)',
  'Faisalabad Samanabad',
  'Gulberg (Faisalabad)',
  'People\'s Colony',
  'Madina Town',
  'D-Type Colony',
  'University Road',
  'Clock Tower',
  'Kohinoor City',
  'Canal Road',
  'UCP (Johar Town)',
  'PU (New Campus)',
  'Model Town',
  'Johar Town'
];

export const VEHICLES = {
  Cars: [
    'Suzuki Alto',
    'Suzuki Mehran',
    'Suzuki Wagon R',
    'Suzuki Cultus',
    'Toyota Corolla',
    'Honda Civic',
    'Honda City',
    'Daihatsu Mira',
    'Toyota Vitz'
  ],
  Bikes: [
    'Honda CD 70',
    'Honda CG 125',
    'Yamaha YBR',
    'Suzuki GD 110S',
    'Road Prince 70',
    'United 70'
  ],
  Scooties: [
    'Honda Scoopy',
    'Metro T9',
    'United 100',
    'Generic Scooty'
  ]
};

export const INITIAL_RIDES: Ride[] = [
  {
    id: 'r-saba',
    driverId: 'u-123',
    driverName: 'Saba Shabbir',
    driverAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
    driverGender: 'Female',
    driverRating: 4.9,
    from: 'Kohinoor City',
    to: 'GCUF (Government College University Faisalabad)',
    date: '2026-05-16',
    time: '09:00 AM',
    price: 110,
    seatsAvailable: 3,
    totalSeats: 4,
    vehicleType: 'Car',
    carModel: 'Suzuki Alto',
    carColor: 'Silver',
    genderSpecific: 'All',
    description: 'Going to GCUF main campus.'
  },
  {
    id: 'r-p1',
    driverId: 'd-ahsan',
    driverName: 'Ahsan',
    driverAvatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=200',
    driverGender: 'Male',
    driverRating: 4.8,
    from: 'Faisalabad Samanabad',
    to: 'GCUF (Government College University Faisalabad)',
    date: '2026-05-15',
    time: '08:00 AM',
    price: 120,
    seatsAvailable: 1,
    totalSeats: 1,
    vehicleType: 'Bike',
    carModel: 'Honda CD 70',
    carColor: 'Red',
    genderSpecific: 'All',
    description: 'Direct to campus. Student only.'
  },
  {
    id: 'r-p2',
    driverId: 'd-nosheen',
    driverName: 'Nosheen',
    driverAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200',
    driverGender: 'Female',
    driverRating: 4.9,
    from: 'Madina Town',
    to: 'GCUF (Government College University Faisalabad)',
    date: '2026-05-15',
    time: '08:15 AM',
    price: 150,
    seatsAvailable: 1,
    totalSeats: 1,
    vehicleType: 'Scooty',
    carModel: 'Honda Scoopy',
    carColor: 'Pink',
    genderSpecific: 'Female',
    description: 'Female students only. Safe ride.'
  },
  {
    id: 'r-p3',
    driverId: 'd-ahmad',
    driverName: 'Ahmad',
    driverAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200',
    driverGender: 'Male',
    driverRating: 4.7,
    from: 'Gulberg (Faisalabad)',
    to: 'GCUF (Government College University Faisalabad)',
    date: '2026-05-15',
    time: '08:30 AM',
    price: 200,
    seatsAvailable: 3,
    totalSeats: 4,
    vehicleType: 'Car',
    carModel: 'Suzuki Swift',
    carColor: 'Silver',
    genderSpecific: 'All',
    description: 'Comfortable commute.'
  },
  {
    id: 'r-p4',
    driverId: 'd-seerat',
    driverName: 'Seerat',
    driverAvatar: 'https://images.unsplash.com/photo-1554151228-14d9def656e4?auto=format&fit=crop&q=80&w=200',
    driverGender: 'Female',
    driverRating: 5.0,
    from: 'People\'s Colony',
    to: 'GCUF (Government College University Faisalabad)',
    date: '2026-05-15',
    time: '08:00 AM',
    price: 180,
    seatsAvailable: 1,
    totalSeats: 1,
    vehicleType: 'Bike',
    carModel: 'Yamaha YBR 125',
    carColor: 'Black',
    genderSpecific: 'Female',
    description: 'Female student looking for regular riders.'
  },
  {
    id: 'r-p5',
    driverId: 'd-zain',
    driverName: 'Zain',
    driverAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    driverGender: 'Male',
    driverRating: 4.6,
    from: 'Gulberg (Faisalabad)',
    to: 'GCUF (Government College University Faisalabad)',
    date: '2026-05-15',
    time: '08:45 AM',
    price: 200,
    seatsAvailable: 2,
    totalSeats: 4,
    vehicleType: 'Car',
    carModel: 'Toyota Corolla',
    carColor: 'White',
    genderSpecific: 'All',
    description: 'Spacious car, going towards major campus areas.'
  }
];

export const CURRENT_USER = {
  id: 'u-123',
  name: 'Saba Shabbir',
  email: 'sabashabbir90393@gmail.com',
  studentId: 'GCUF-2024-88',
  university: 'Government College University Faisalabad (GCUF)',
  avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
  rating: 5.0,
  isDriver: false,
  isVerified: false
};
