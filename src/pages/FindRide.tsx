/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Filter, Users, Star, Car, Banknote, Clock, ArrowRight, ShieldCheck, MapPinned, MessageSquare, Bike, Search } from 'lucide-react';
import { storage } from '../lib/storage';
import { Ride, Page, Booking } from '../types';
import { formatDisplayDate, formatDisplayTime } from '../lib/formatters';

interface FindRideProps {
  setCurrentPage: (page: Page) => void;
  searchFilters: any;
  onBookSuccess?: () => void;
  onOpenChat?: (driver: {name: string, avatar?: string}) => void;
}

export default function FindRide({ setCurrentPage, searchFilters, onBookSuccess, onOpenChat }: FindRideProps) {
  const [rides, setRides] = useState<any[]>([]);
  const [filteredRides, setFilteredRides] = useState<any[]>([]);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState<string | number | null>(null);
  const [isBooking, setIsBooking] = useState<string | number | null>(null);

  // Dummy rides for demo as requested
  const dummyRides: any[] = [
    { 
      id: "dr-1", 
      driverName: "Saba Shabbir", 
      driverAvatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200",
      driverRating: 4.9,
      vehicleType: "Car",
      vehicle: "Honda Civic", 
      carColor: "Black",
      pickup: "DHA Phase 1", 
      dropoff: "DHA Phase 3", 
      price: 200, 
      time: "06:25 PM", 
      date: "14-05-2026", 
      seatsAvailable: 0,
      totalSeats: 2,
      seats: "0/2",
      genderSpecific: "All"
    },
    { 
      id: "dr-2", 
      driverName: "Ahsan", 
      driverAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200",
      driverRating: 4.8,
      vehicleType: "Bike",
      vehicle: "Honda CD 70", 
      carColor: "Red",
      pickup: "Samanabad", 
      dropoff: "GCUF", 
      price: 120, 
      time: "08:15 AM", 
      date: "15-05-2026", 
      seatsAvailable: 1,
      totalSeats: 2,
      seats: "1/2",
      genderSpecific: "All"
    },
    { 
      id: "dr-3", 
      driverName: "Nosheen", 
      driverAvatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200",
      driverRating: 4.9,
      vehicleType: "Car",
      vehicle: "Suzuki Swift", 
      carColor: "Silver",
      pickup: "Gulberg", 
      dropoff: "University", 
      price: 150, 
      time: "09:00 AM", 
      date: "15-05-2026", 
      seatsAvailable: 2,
      totalSeats: 4,
      seats: "2/4",
      genderSpecific: "Female"
    },
    { 
      id: "dr-4", 
      driverName: "Ahmad", 
      driverAvatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200",
      driverRating: 4.7,
      vehicleType: "Bike",
      vehicle: "Yamaha YBR", 
      carColor: "Black",
      pickup: "Peoples Colony", 
      dropoff: "Main Campus", 
      price: 100, 
      time: "05:30 PM", 
      date: "15-05-2026", 
      seatsAvailable: 1,
      totalSeats: 1,
      seats: "1/1",
      genderSpecific: "All"
    },
    { 
      id: "dr-5", 
      driverName: "Seerat", 
      driverAvatar: "https://images.unsplash.com/photo-1554151228-14d9def656e4?auto=format&fit=crop&q=80&w=200",
      driverRating: 5.0,
      vehicleType: "Scooty",
      vehicle: "Metro T9", 
      carColor: "Pink",
      pickup: "People's Colony", 
      dropoff: "GCUF", 
      price: 180, 
      time: "08:00 AM", 
      date: "15-05-2026", 
      seatsAvailable: 1,
      totalSeats: 1,
      seats: "1/1",
      genderSpecific: "Female"
    }
  ];

  // Filters state
  const [priceRange, setPriceRange] = useState(1000);
  const [genderFilter, setGenderFilter] = useState('All');
  const [availabilityFilter, setAvailabilityFilter] = useState(false);

  useEffect(() => {
    // Combine storage rides with dummy rides to ensure 5 rides are always visible for the demo
    const allRides = storage.getRides();
    console.log('Total rides in storage:', allRides.length);
    
    // De-duplicate if needed or just use dummyRides for the demo priority
    const combined = [...dummyRides];
    
    // Add unique storage rides that aren't already represented by dummy names
    allRides.forEach(ar => {
      if (!combined.some(c => c.driverName === ar.driverName)) {
        combined.push(ar);
      }
    });

    setRides(combined);
  }, []);

  useEffect(() => {
    let result = [...rides];

    // Apply search filters from Home page - be flexible with string matching
    if (searchFilters?.from) {
      const fromLower = (searchFilters.from || '').toLowerCase().trim();
      if (fromLower) {
        result = result.filter(r => 
          r?.from?.toLowerCase()?.includes(fromLower) || 
          fromLower?.includes(r?.from?.toLowerCase())
        );
      }
    }
    if (searchFilters?.to) {
      const toLower = (searchFilters.to || '').toLowerCase().trim();
      // Special case for 'GCUF' abbreviation
      if (toLower.includes('gcuf')) {
        result = result.filter(r => r?.to?.toLowerCase()?.includes('gcuf'));
      } else if (toLower) {
        result = result.filter(r => 
          r?.to?.toLowerCase()?.includes(toLower) || 
          toLower?.includes(r?.to?.toLowerCase())
        );
      }
    }
    if (searchFilters?.date) {
      result = result.filter(r => r.date === searchFilters.date);
    }

    // Apply sidebar filters
    result = result.filter(r => r.price <= priceRange);
    if (genderFilter !== 'All') {
      result = result.filter(r => r.genderSpecific === genderFilter || r.genderSpecific === 'All');
    }
    if (availabilityFilter) {
      result = result.filter(r => r.seatsAvailable > 0);
    }

    setFilteredRides(result);
  }, [rides, searchFilters, priceRange, genderFilter, availabilityFilter]);

  const handleBook = (ride: any) => {
    setIsBooking(ride.id);
    
    // Simulate booking process with loading spinner
    setTimeout(() => {
      if (ride.id && typeof ride.id === 'string' && ride.id.startsWith('r-')) {
        const user = storage.getUser();
        const booking: Booking = {
          id: `b-${Date.now()}`,
          rideId: ride.id,
          passengerId: user.id,
          status: 'Confirmed',
          bookingDate: new Date().toISOString()
        };
        storage.saveBooking(booking);
      }
      
      setIsBooking(null);
      setBookingSuccess(ride.id);
      onBookSuccess?.();
      
      // Update local state seat count for dummy rides
      setRides(prev => prev.map(r => 
        r.id === ride.id && r.seatsAvailable > 0 
          ? { ...r, seatsAvailable: r.seatsAvailable - 1 } 
          : r
      ));
      
      setTimeout(() => {
        setBookingSuccess(null);
      }, 3000);
    }, 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside className="w-full md:w-80 space-y-6">
          <div className="uniride-card p-6 sticky top-24">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-display font-bold text-lg flex items-center gap-2">
                <Filter className="w-5 h-5 text-brand-primary" />
                Filters
              </h3>
              <button 
                onClick={() => {
                  setPriceRange(1000);
                  setGenderFilter('All');
                  setAvailabilityFilter(false);
                }}
                className="text-xs font-semibold text-brand-primary hover:underline"
              >
                Reset
              </button>
            </div>

            <div className="space-y-8">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">Max Price (PKR)</label>
                <input 
                  type="range" 
                  min="0" 
                  max="1000" 
                  step="50"
                  value={priceRange}
                  onChange={(e) => setPriceRange(parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-brand-primary"
                />
                <div className="flex justify-between mt-2 text-sm font-medium text-slate-600">
                  <span>PKR 0</span>
                  <span>PKR {priceRange}</span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">Preference</label>
                <div className="grid grid-cols-1 gap-2">
                  {['All', 'Male', 'Female'].map((pref) => (
                    <button
                      key={pref}
                      onClick={() => setGenderFilter(pref)}
                      className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                        genderFilter === pref 
                          ? 'bg-brand-primary text-white shadow-lg shadow-brand-primary/20' 
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {pref === 'All' ? 'Mixed / Any' : `${pref} Only`}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <span className="text-sm font-medium text-slate-700">Only Available</span>
                <button 
                  onClick={() => setAvailabilityFilter(!availabilityFilter)}
                  className={`w-12 h-6 rounded-full transition-colors relative ${availabilityFilter ? 'bg-brand-secondary' : 'bg-slate-300'}`}
                >
                  <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${availabilityFilter ? 'left-7' : 'left-1'}`} />
                </button>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-display font-bold text-slate-900">
              Available Rides
              <span className="ml-3 text-sm font-medium text-slate-400 px-3 py-1 bg-slate-100 rounded-full">
                {filteredRides.length} results
              </span>
            </h2>
          </div>

          <div className="space-y-6">
            <AnimatePresence mode="popLayout">
              {filteredRides.length === 0 ? (
                <motion.div 
                   key="no-rides"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center py-24 bg-white rounded-[40px] border border-slate-200 shadow-sm px-6"
                >
                  <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-300">
                    <Search className="w-12 h-12" />
                  </div>
                  <h3 className="text-2xl font-display font-bold text-slate-900 mb-2">No Rides Found</h3>
                  <p className="text-slate-500 font-medium mb-8 max-w-sm mx-auto">
                    Try adjusting your filters or search for a different route.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button 
                      onClick={() => setCurrentPage('Home')}
                      className="bg-brand-primary text-white px-8 py-3 rounded-2xl font-bold hover:scale-105 transition-all shadow-lg shadow-brand-primary/20"
                    >
                      Return to Home
                    </button>
                    <button 
                      onClick={() => {
                        setPriceRange(1000);
                        setGenderFilter('All');
                        setAvailabilityFilter(false);
                      }}
                      className="bg-slate-100 text-slate-600 px-8 py-3 rounded-2xl font-bold hover:bg-slate-200 transition-all"
                    >
                      Clear Filters
                    </button>
                  </div>
                </motion.div>
              ) : (
                filteredRides.map((ride) => {
                  const displayDriverName = ride.driverName || 'Saba Shabbir';
                  const initials = displayDriverName.split(' ').map((n: string) => n[0]).join('').toUpperCase().substring(0, 2);
                  
                  // Flexible mapping to support both dummy and storage data models
                  const pickup = ride.pickup || ride.from || 'N/A';
                  const dropoff = ride.dropoff || ride.to || 'N/A';
                  const vehicle = ride.vehicle || ride.carModel || 'Suzuki Alto';
                  const color = ride.carColor || 'Silver';

                  return (
                    <motion.div
                      key={ride.id}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="uniride-card overflow-hidden"
                    >
                      <div className="p-6">
                        <div className="flex flex-col md:flex-row justify-between gap-6">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-4">
                              <div className="relative">
                                <div className="w-14 h-14 rounded-2xl bg-brand-primary/10 flex items-center justify-center text-brand-primary font-bold overflow-hidden border-2 border-white shadow-md">
                                  {ride?.driverAvatar ? (
                                    <img src={ride.driverAvatar} alt={displayDriverName} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                                  ) : (
                                    initials
                                  )}
                                  <div className="absolute top-0 right-0 p-1 bg-white/80 backdrop-blur-sm rounded-bl-lg">
                                    {ride?.vehicleType === 'Car' ? (
                                      <Car className="w-3 h-3 text-brand-primary" />
                                    ) : (
                                      <Bike className="w-3 h-3 text-brand-primary" />
                                    )}
                                  </div>
                                </div>
                                {ride?.driverGender === 'Female' && (
                                  <div className="absolute -top-1 -right-1 bg-pink-500 text-white p-1 rounded-full border-2 border-white shadow-sm ring-2 ring-pink-500/20">
                                    <Users className="w-2.5 h-2.5" />
                                  </div>
                                )}
                              </div>
                              <div>
                                <div className="flex items-center gap-2">
                                  <h4 className="font-bold text-slate-900">{displayDriverName}</h4>
                                  <div className="flex items-center gap-1 px-2 py-0.5 bg-yellow-100 text-yellow-700 rounded-lg text-[10px] font-bold">
                                    <Star className="w-3 h-3 fill-yellow-700" />
                                    {ride?.driverRating || 0}
                                  </div>
                                  <ShieldCheck className="w-4 h-4 text-brand-secondary" />
                                </div>
                                <p className="text-xs text-slate-400 font-medium">{vehicle} • {color}</p>
                              </div>
                            </div>
                            
                            <div className="relative pl-6 space-y-6 pt-2">
                              <div className="absolute left-[7px] top-4 bottom-4 w-0.5 bg-slate-100" />
                              <div className="relative">
                                <div className="absolute -left-[23px] top-1 w-3 h-3 rounded-full border-2 border-brand-primary bg-white" />
                                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">Pick up</div>
                                <div className="text-sm font-semibold text-slate-800">{pickup}</div>
                              </div>
                              <div className="relative">
                                <div className="absolute -left-[23px] top-1 w-3 h-3 rounded-full border-2 border-brand-secondary bg-white" />
                                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">Drop off</div>
                                <div className="text-sm font-semibold text-slate-800">{dropoff}</div>
                              </div>
                            </div>
                          </div>

                          <div className="md:w-px h-full bg-slate-100" />

                          <div className="md:w-64 flex flex-col justify-between">
                            <div className="space-y-4">
                              <div className="flex items-center justify-between text-sm">
                                <span className="text-slate-400 flex items-center gap-2"><Clock className="w-4 h-4" /> {formatDisplayDate(ride?.date || 'N/A')}</span>
                                <span className="font-bold text-brand-primary">{formatDisplayTime(ride?.time || 'N/A')}</span>
                              </div>
                              <div className="flex items-center justify-between text-sm">
                                <span className="text-slate-400 flex items-center gap-2"><Users className="w-4 h-4" /> Available Seats</span>
                                <span className={`font-bold ${ride?.seatsAvailable === 0 ? 'text-red-500' : 'text-slate-800'}`}>
                                  {ride?.seatsAvailable ?? 0} / {ride?.totalSeats ?? 0}
                                </span>
                              </div>
                              {ride?.genderSpecific && ride.genderSpecific !== 'All' && (
                                <div className="flex items-center gap-2 px-3 py-1.5 bg-pink-100 text-pink-700 rounded-xl text-xs font-bold ring-4 ring-pink-50">
                                  <Users className="w-4 h-4" />
                                  {ride.genderSpecific} Only Ride
                                </div>
                              )}
                            </div>

                            <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                              <div className="flex flex-col">
                                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Price</span>
                                <span className="text-2xl font-display font-bold text-slate-900">
                                  <span className="text-sm font-medium text-slate-400 mr-1">PKR</span>
                                  {ride?.price || 0}
                                </span>
                              </div>
                              
                              <div className="flex items-center gap-2">
                                <button 
                                  onClick={() => onOpenChat?.({ name: displayDriverName, avatar: ride.driverAvatar })}
                                  className="p-3 bg-slate-100 text-slate-600 rounded-xl hover:bg-slate-200 transition-all active:scale-95"
                                  title="Chat with Driver"
                                >
                                  <MessageSquare className="w-5 h-5" />
                                </button>
                                
                                <button 
                                  onClick={() => handleBook(ride)}
                                  disabled={ride.seatsAvailable === 0 || bookingSuccess === ride.id || isBooking === ride.id}
                                  className={`px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all ${
                                    bookingSuccess === ride.id
                                      ? 'bg-brand-secondary text-white'
                                      : isBooking === ride.id
                                      ? 'bg-brand-primary/80 text-white cursor-wait'
                                      : ride.seatsAvailable === 0
                                      ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                                      : 'bg-brand-primary text-white hover:bg-brand-primary/90 hover:scale-105 active:scale-95 shadow-lg shadow-brand-primary/20'
                                  }`}
                                >
                                  {isBooking === ride.id ? (
                                    <>
                                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                      Booking...
                                    </>
                                  ) : bookingSuccess === ride.id ? (
                                    <>
                                      <ShieldCheck className="w-5 h-5" />
                                      Ride Booked!
                                    </>
                                  ) : ride.seatsAvailable === 0 ? (
                                    'Full'
                                  ) : (
                                    <>
                                      Book Now
                                      <ArrowRight className="w-4 h-4" />
                                    </>
                                  )}
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })
              )}
            </AnimatePresence>
          </div>
        </main>
      </div>
    </div>
  );
}
