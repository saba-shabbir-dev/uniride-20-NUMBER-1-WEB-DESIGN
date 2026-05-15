/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Calendar, Search, ShieldCheck, Users, Wallet } from 'lucide-react';
import { Page } from '../types';
import { LOCATIONS } from '../constants';
import { formatDisplayDate } from '../lib/formatters';

interface HomeProps {
  setCurrentPage: (page: Page) => void;
  setSearchFilters: (filters: any) => void;
}

export default function Home({ setCurrentPage, setSearchFilters }: HomeProps) {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [date, setDate] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchFilters({ from, to, date });
    setCurrentPage('FindRide');
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 gradient-bg -z-10" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1517502884422-41eaead166d4?auto=format&fit=crop&q=80&w=2625&ixlib=rb-4.0.3')] bg-cover bg-center mix-blend-overlay opacity-30" />
        
        <div className="max-w-5xl mx-auto px-4 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-display font-bold text-white mb-6 leading-tight"
          >
            Smart Carpooling for <br />
            <span className="text-brand-secondary">University Students</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-100 mb-10 max-w-2xl mx-auto"
          >
            Connect with fellow students, save on commute costs, and arrive at campus safely. Join the UniRide community today.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-white p-2 rounded-3xl shadow-2xl max-w-4xl mx-auto"
          >
            <form onSubmit={handleSearch} className="flex flex-col md:flex-row items-center gap-2">
              <div className="flex-1 w-full min-w-[200px] relative px-4 py-3 border-b md:border-b-0 md:border-r border-slate-100">
                <div className="flex items-center gap-3">
                   <MapPin className="text-brand-primary w-5 h-5" />
                   <div className="flex-1 text-left">
                     <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-400">Leaving From</label>
                     <input 
                       list="locations-from"
                       value={from}
                       onChange={(e) => setFrom(e.target.value)}
                       placeholder="Select or type location"
                       className="w-full bg-transparent border-none p-0 text-sm focus:ring-0 cursor-pointer placeholder:text-slate-300"
                     />
                     <datalist id="locations-from">
                       {LOCATIONS.map(loc => <option key={loc} value={loc} />)}
                     </datalist>
                   </div>
                </div>
              </div>

              <div className="flex-1 w-full min-w-[200px] relative px-4 py-3 border-b md:border-b-0 md:border-r border-slate-100">
                <div className="flex items-center gap-3">
                   <MapPin className="text-brand-secondary w-5 h-5" />
                   <div className="flex-1 text-left">
                     <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-400">Going To</label>
                     <input 
                       list="locations-to"
                       value={to}
                       onChange={(e) => setTo(e.target.value)}
                       placeholder="e.g. GCUF (Main Campus)"
                       className="w-full bg-transparent border-none p-0 text-sm focus:ring-0 cursor-pointer placeholder:text-slate-300"
                     />
                     <datalist id="locations-to">
                       {LOCATIONS.map(loc => <option key={loc} value={loc} />)}
                     </datalist>
                   </div>
                </div>
              </div>

              <div className="flex-1 w-full min-w-[150px] relative px-4 py-3 border-b md:border-b-0 border-slate-100">
                <div className="flex items-center gap-3">
                  <Calendar className="text-brand-primary w-5 h-5" />
                  <div className="flex-1 text-left">
                    <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-400">Date</label>
                    <input 
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full bg-transparent border-none p-0 text-sm focus:ring-0 cursor-pointer"
                    />
                    {date && (
                      <span className="absolute -bottom-5 left-0 text-[9px] font-bold text-brand-primary whitespace-nowrap">
                        {formatDisplayDate(date)}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <button 
                type="submit"
                className="w-full md:w-auto bg-brand-primary hover:bg-brand-primary/90 text-white px-8 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all active:scale-95 shadow-lg shadow-brand-primary/20"
              >
                <Search className="w-5 h-5" />
                Find Ride
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-display font-bold text-slate-900 mb-4">Why choose UniRide?</h2>
            <p className="text-slate-500 max-w-2xl mx-auto">Designed by students, for students. We prioritize safety and affordability.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="uniride-card p-8 text-center bg-slate-50/50">
              <div className="w-16 h-16 bg-brand-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <ShieldCheck className="text-brand-primary w-8 h-8" />
              </div>
              <h3 className="font-display font-bold text-xl mb-3">Student Verified</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Every user must upload their official University ID. We ensure that you only ride with students from recognized institutions.
              </p>
            </div>

            <div className="uniride-card p-8 text-center bg-slate-50/50">
              <div className="w-16 h-16 bg-brand-secondary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Wallet className="text-brand-secondary w-8 h-8" />
              </div>
              <h3 className="font-display font-bold text-xl mb-3">Cost Efficient</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Split fuel costs and parking fees. Save up to 70% on your daily commute compared to ride-hailing apps or solo driving.
              </p>
            </div>

            <div className="uniride-card p-8 text-center bg-slate-50/50">
              <div className="w-16 h-16 bg-brand-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Users className="text-brand-primary w-8 h-8" />
              </div>
              <h3 className="font-display font-bold text-xl mb-3">Community First</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Build connections with peers. Our female-only filters provide extra comfort and safety for women riders.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto gradient-bg rounded-[32px] p-8 md:p-16 text-center text-white shadow-2xl">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-6 italic">Have a car and an empty seat?</h2>
          <p className="text-blue-100 mb-10 max-w-xl mx-auto">Help a fellow student and earn extra cash for your next semester. Offering a ride takes less than 2 minutes.</p>
          <button 
            onClick={() => setCurrentPage('OfferRide')}
            className="bg-brand-secondary hover:bg-brand-secondary/90 text-white px-10 py-4 rounded-2xl font-bold transition-all active:scale-95 shadow-xl shadow-brand-secondary/20"
          >
            Offer a Ride Now
          </button>
        </div>
      </section>
    </div>
  );
}
