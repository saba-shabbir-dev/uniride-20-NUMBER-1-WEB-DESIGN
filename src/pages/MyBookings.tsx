/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Car, 
  MapPin, 
  Clock, 
  Users, 
  ChevronRight, 
  CheckCircle2, 
  XCircle, 
  AlertCircle,
  Calendar,
  Wallet,
  Bike
} from 'lucide-react';
import { storage } from '../lib/storage';
import { Ride, Booking, Page } from '../types';
import { formatDisplayDate, formatDisplayTime } from '../lib/formatters';

interface MyBookingsProps {
  setCurrentPage: (page: Page) => void;
}

export default function MyBookings({ setCurrentPage }: MyBookingsProps) {
  const [tab, setTab] = useState<'Passenger' | 'Driver'>('Passenger');
  const [bookings, setBookings] = useState<(Booking & { ride: Ride })[]>([]);
  const [offeredRides, setOfferedRides] = useState<Ride[]>([]);
  const user = storage.getUser();

  useEffect(() => {
    // Get passenger bookings
    const allBookings = storage.getBookings();
    const allRides = storage.getRides();
    
    const passengerBookings = allBookings
      .filter(b => b.passengerId === user.id)
      .map(b => ({
        ...b,
        ride: allRides.find(r => r.id === b.rideId) as Ride
      }))
      .filter(b => !!b.ride);
    
    setBookings(passengerBookings);

    // Get offered rides
    const driverRides = allRides.filter(r => r.driverId === user.id);
    setOfferedRides(driverRides);
  }, [user.id]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-12 min-h-[600px]">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
        <div>
          <h2 className="text-3xl font-display font-bold text-slate-900 mb-2">My Dashboard</h2>
          <p className="text-slate-500">Track your rides and earnings in one place.</p>
        </div>

        <div className="bg-white p-1 rounded-2xl border border-slate-200 flex gap-1">
          <button
            onClick={() => setTab('Passenger')}
            className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${
              tab === 'Passenger' ? 'bg-brand-primary text-white shadow-lg shadow-brand-primary/20' : 'text-slate-500 hover:bg-slate-50'
            }`}
          >
            As Passenger
          </button>
          <button
            onClick={() => setTab('Driver')}
            className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${
              tab === 'Driver' ? 'bg-brand-primary text-white shadow-lg shadow-brand-primary/20' : 'text-slate-500 hover:bg-slate-50'
            }`}
          >
            As Driver
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {tab === 'Passenger' ? (
          <motion.div
            key="passenger-view"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            {bookings.length === 0 ? (
              <div className="text-center py-20 bg-white rounded-[32px] border border-slate-200">
                <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300">
                  <Car className="w-8 h-8" />
                </div>
                <p className="text-slate-500 font-medium mb-6">You haven't booked any rides yet.</p>
                <button 
                  onClick={() => setCurrentPage('FindRide')}
                  className="bg-brand-primary text-white px-8 py-3 rounded-2xl font-bold hover:scale-105 transition-all shadow-lg"
                >
                  Find a Ride
                </button>
              </div>
            ) : (
              bookings.map((booking) => (
                <div key={booking.id} className="uniride-card overflow-hidden">
                  <div className="p-6">
                    <div className="flex flex-col md:flex-row justify-between gap-6">
                      <div className="flex-1 border-b md:border-b-0 md:border-r border-slate-100 pb-6 md:pb-0 md:pr-6">
                        <div className="flex items-center justify-between mb-4">
                          <span className="text-xs font-bold text-brand-primary px-3 py-1 bg-brand-primary/10 rounded-full">
                            {booking?.status?.toUpperCase() || 'UNKNOWN'}
                          </span>
                          <span className="text-[10px] text-slate-400 font-mono">ID: {booking?.id || 'N/A'}</span>
                        </div>
                        
                        <div className="space-y-3">
                          <div className="flex items-center gap-3">
                            <MapPin className="w-4 h-4 text-brand-primary" />
                            <span className="text-sm font-semibold">{booking?.ride?.from || 'N/A'}</span>
                            <ChevronRight className="w-4 h-4 text-slate-300" />
                            <span className="text-sm font-semibold">{booking?.ride?.to || 'N/A'}</span>
                          </div>
                          <div className="flex items-center gap-6">
                            <div className="flex items-center gap-2 text-slate-500 text-sm">
                              <Calendar className="w-4 h-4" />
                              {formatDisplayDate(booking?.ride?.date || 'N/A')}
                            </div>
                            <div className="flex items-center gap-2 text-brand-primary text-sm font-bold">
                              <Clock className="w-4 h-4" />
                              {formatDisplayTime(booking?.ride?.time || 'N/A')}
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="w-full md:w-64 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center font-bold text-slate-500 overflow-hidden relative">
                            {booking.ride?.driverAvatar ? (
                              <img src={booking.ride.driverAvatar} alt={booking.ride.driverName} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                            ) : (
                              booking.ride?.driverName?.[0] || 'U'
                            )}
                            <div className="absolute top-0 right-0 p-0.5 bg-white/80 backdrop-blur-sm rounded-bl-md">
                              {booking.ride?.vehicleType === 'Car' ? (
                                <Car className="w-2.5 h-2.5 text-brand-primary" />
                              ) : (
                                <Bike className="w-2.5 h-2.5 text-brand-primary" />
                              )}
                            </div>
                          </div>
                          <div>
                            <p className="text-xs text-slate-400 font-bold uppercase">Driver</p>
                            <p className="text-sm font-bold text-slate-800">{booking.ride?.driverName || 'Unknown Driver'}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Total</p>
                          <p className="text-sm font-black text-slate-900 tracking-tight">PKR {booking?.ride?.price || 0}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </motion.div>
        ) : (
          <motion.div
            key="driver-view"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            {offeredRides.length === 0 ? (
              <div className="text-center py-20 bg-white rounded-[32px] border border-slate-200">
                <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <p className="text-slate-500 font-medium mb-6">You haven't offered any rides yet.</p>
                <button 
                  onClick={() => setCurrentPage('OfferRide')}
                  className="bg-brand-primary text-white px-8 py-3 rounded-2xl font-bold hover:scale-105 transition-all shadow-lg"
                >
                  Offer a Ride
                </button>
              </div>
            ) : (
              offeredRides.map((ride) => (
                <div key={ride.id} className="uniride-card overflow-hidden">
                  <div className="p-6">
                    <div className="flex flex-col md:flex-row justify-between gap-6">
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-4">
                          <span className="text-xs font-bold text-brand-secondary px-3 py-1 bg-brand-secondary/10 rounded-full">
                            ACTIVE
                          </span>
                          <div className="flex items-center gap-2 text-[10px] text-slate-400 font-mono">
                            {ride?.vehicleType === 'Car' ? (
                              <Car className="w-3 h-3" />
                            ) : (
                              <Bike className="w-3 h-3" />
                            )}
                            <span>{ride?.carModel || 'N/A'} • {ride?.carColor || 'N/A'}</span>
                          </div>
                        </div>
                        
                        <div className="space-y-3">
                          <div className="flex items-center gap-3">
                            <MapPin className="w-4 h-4 text-brand-primary" />
                            <span className="text-sm font-semibold">{ride?.from || 'N/A'}</span>
                            <ChevronRight className="w-4 h-4 text-slate-300" />
                            <span className="text-sm font-semibold">{ride?.to || 'N/A'}</span>
                          </div>
                          <div className="flex items-center gap-6">
                            <div className="flex items-center gap-2 text-slate-500 text-sm">
                              <Calendar className="w-4 h-4" />
                              {formatDisplayDate(ride?.date || 'N/A')}
                            </div>
                            <div className="flex items-center gap-2 text-brand-primary text-sm font-bold">
                              <Clock className="w-4 h-4" />
                              {formatDisplayTime(ride?.time || 'N/A')}
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="w-full md:w-80 flex flex-col justify-between">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex -space-x-2">
                            {[...Array(Math.max(0, (ride?.totalSeats || 0) - (ride?.seatsAvailable || 0)))].map((_, i) => (
                              <div key={i} className="w-8 h-8 rounded-full bg-brand-secondary border-2 border-white flex items-center justify-center text-[10px] font-bold text-white shadow-sm">
                                P{i+1}
                              </div>
                            ))}
                            {[...Array(Math.max(0, ride?.seatsAvailable || 0))].map((_, i) => (
                              <div key={i} className="w-8 h-8 rounded-full bg-slate-100 border-2 border-white flex items-center justify-center text-[10px] font-bold text-slate-300">
                                
                              </div>
                            ))}
                          </div>
                          <div className="text-right">
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Expected Gains</p>
                            <p className="text-xl font-black text-brand-secondary tracking-tight">PKR {((ride?.totalSeats || 0) - (ride?.seatsAvailable || 0)) * (ride?.price || 0)}</p>
                          </div>
                        </div>
                        
                        <div className="flex gap-2">
                          <button className="flex-1 py-2 text-xs font-bold bg-slate-100 text-slate-600 rounded-lg hover:bg-slate-200 transition-all">
                            Manage Ride
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <section className="mt-16 bg-slate-900 rounded-[32px] p-8 md:p-12 text-white relative overflow-hidden">
        <div className="absolute right-0 top-0 w-64 h-64 bg-brand-secondary/20 blur-[100px] -z-0" />
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex gap-6 items-center">
            <div className="w-16 h-16 bg-brand-secondary rounded-2xl flex items-center justify-center shadow-lg shadow-brand-secondary/40">
              <Wallet className="w-8 h-8 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-display font-bold">Total Savings</h3>
              <p className="text-slate-400 text-sm">Estimated savings from carpooling this month.</p>
            </div>
          </div>
          <div className="text-center md:text-right">
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.3em] mb-1">Your Total</p>
            <p className="text-5xl font-black text-brand-secondary tracking-tight">PKR 2,450</p>
          </div>
        </div>
      </section>
    </div>
  );
}
