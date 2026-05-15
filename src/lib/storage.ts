/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Ride, Booking, User } from '../types';
import { INITIAL_RIDES, CURRENT_USER } from '../constants';

const RIDES_KEY = 'uniride_rides';
const BOOKINGS_KEY = 'uniride_bookings';
const USER_KEY = 'uniride_user';

export const storage = {
  getRides: (): Ride[] => {
    const data = localStorage.getItem(RIDES_KEY);
    if (!data) {
      localStorage.setItem(RIDES_KEY, JSON.stringify(INITIAL_RIDES));
      return INITIAL_RIDES;
    }
    return JSON.parse(data);
  },

  saveRide: (ride: Ride) => {
    const rides = storage.getRides();
    rides.unshift(ride);
    localStorage.setItem(RIDES_KEY, JSON.stringify(rides));
  },

  updateRide: (updatedRide: Ride) => {
    const rides = storage.getRides();
    const index = rides.findIndex(r => r.id === updatedRide.id);
    if (index !== -1) {
      rides[index] = updatedRide;
      localStorage.setItem(RIDES_KEY, JSON.stringify(rides));
    }
  },

  getBookings: (): Booking[] => {
    const data = localStorage.getItem(BOOKINGS_KEY);
    return data ? JSON.parse(data) : [];
  },

  saveBooking: (booking: Booking) => {
    const bookings = storage.getBookings();
    bookings.unshift(booking);
    localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
    
    // Also update ride seats
    const rides = storage.getRides();
    const rideIndex = rides.findIndex(r => r.id === booking.rideId);
    if (rideIndex !== -1 && rides[rideIndex].seatsAvailable > 0) {
      rides[rideIndex].seatsAvailable -= 1;
      storage.updateRide(rides[rideIndex]);
    }
  },

  getUser: (): User => {
    const data = localStorage.getItem(USER_KEY);
    if (!data) {
      localStorage.setItem(USER_KEY, JSON.stringify(CURRENT_USER));
      return CURRENT_USER as User;
    }
    return JSON.parse(data);
  },

  updateUser: (user: User) => {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  }
};
