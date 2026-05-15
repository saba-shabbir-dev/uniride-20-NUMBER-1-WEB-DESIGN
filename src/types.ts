/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface User {
  id: string;
  name: string;
  email: string;
  studentId: string;
  isDriver: boolean;
  avatar?: string;
  university: string;
  rating: number;
  isVerified: boolean;
}

export interface Ride {
  id: string;
  driverId: string;
  driverName: string;
  driverAvatar?: string;
  driverGender?: 'Male' | 'Female';
  driverRating: number;
  from: string;
  to: string;
  date: string;
  time: string;
  price: number;
  seatsAvailable: number;
  totalSeats: number;
  vehicleType: 'Car' | 'Bike' | 'Scooty';
  carModel: string;
  carColor: string;
  genderSpecific?: 'Male' | 'Female' | 'All';
  description?: string;
  stops?: string[];
}

export interface Booking {
  id: string;
  rideId: string;
  passengerId: string;
  status: 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';
  bookingDate: string;
}

export type Page = 'Landing' | 'Login' | 'Signup' | 'OTP' | 'Verification' | 'Home' | 'FindRide' | 'OfferRide' | 'Profile' | 'MyBookings';
