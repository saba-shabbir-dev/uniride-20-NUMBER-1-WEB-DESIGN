/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MapPin, 
  Car, 
  Users, 
  Banknote, 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft, 
  Info,
  Calendar,
  Clock,
  ShieldCheck
} from 'lucide-react';
import { storage } from '../lib/storage';
import { Ride, Page } from '../types';
import { LOCATIONS, VEHICLES } from '../constants';
import { formatDisplayDate, formatDisplayTime } from '../lib/formatters';

interface OfferRideProps {
  setCurrentPage: (page: Page) => void;
}

export default function OfferRide({ setCurrentPage }: OfferRideProps) {
  const [step, setStep] = useState(1);
  const totalSteps = 3;

  const [formData, setFormData] = useState({
    from: '',
    to: 'GCUF (Government College University Faisalabad)',
    date: '',
    time: '',
    vehicleType: 'Car' as 'Car' | 'Bike' | 'Scooty',
    carModel: '',
    carColor: '',
    seatsAvailable: '3',
    price: '',
    genderSpecific: 'All',
    description: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePriceQuickSelect = (val: number) => {
    setFormData(prev => ({ ...prev, price: val.toString() }));
  };

  const handleVehicleTypeChange = (type: 'Car' | 'Bike' | 'Scooty') => {
    setFormData(prev => ({ 
      ...prev, 
      vehicleType: type,
      seatsAvailable: type === 'Car' ? '3' : '1', // Default seats for bikes/scooties
      carModel: '' // Reset model when type changes
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const user = storage.getUser();
    
    const newRide: Ride = {
      id: `r-${Date.now()}`,
      driverId: user?.id || 'unknown',
      driverName: user?.name || 'Unknown User',
      driverRating: user?.rating || 0,
      from: formData.from,
      to: formData.to,
      date: formData.date,
      time: formData.time,
      price: parseInt(formData.price || '0'),
      seatsAvailable: parseInt(formData.seatsAvailable || '1'),
      totalSeats: parseInt(formData.seatsAvailable || '1'),
      vehicleType: formData.vehicleType,
      carModel: formData.carModel,
      carColor: formData.carColor,
      genderSpecific: formData.genderSpecific as any,
      description: formData.description
    };

    storage.saveRide(newRide);
    setStep(4); // Success step
  };

  const nextStep = () => setStep(s => Math.min(s + 1, totalSteps));
  const prevStep = () => setStep(s => Math.max(s - 1, 1));

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="mb-12">
        <h2 className="text-3xl font-display font-bold text-slate-900 mb-2">Offer a Ride</h2>
        <p className="text-slate-500">Help students and share the journey.</p>
        
        {step < 4 && (
          <div className="mt-8 flex items-center gap-2">
            {[1, 2, 3].map((s) => (
              <div 
                key={s} 
                className={`flex-1 h-2 rounded-full transition-all duration-500 ${
                  s <= step ? 'bg-brand-primary' : 'bg-slate-200'
                }`} 
              />
            ))}
          </div>
        )}
      </div>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="uniride-card p-8"
          >
            <div className="flex items-center gap-2 mb-6 text-brand-primary">
              <MapPin className="w-5 h-5 font-bold" />
              <h3 className="font-bold text-lg">Route Details</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Pick up Location</label>
                <select 
                  name="from"
                  value={formData.from}
                  onChange={handleInputChange}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-brand-primary focus:border-brand-primary outline-none"
                >
                  <option value="">Select location</option>
                  {LOCATIONS.map(loc => <option key={loc} value={loc}>{loc}</option>)}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Drop off Location (Campus)</label>
                <select 
                  name="to"
                  value={formData.to}
                  onChange={handleInputChange}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-brand-primary focus:border-brand-primary outline-none"
                >
                  <option value="">Select location</option>
                  {LOCATIONS.map(loc => <option key={loc} value={loc}>{loc}</option>)}
                </select>
              </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-3.5 w-4 h-4 text-slate-400" />
                    <input 
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleInputChange}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-12 pr-4 py-3 text-sm focus:ring-2 focus:ring-brand-primary outline-none"
                    />
                  </div>
                  {formData.date && (
                    <p className="text-[10px] font-bold text-brand-primary ml-1">Selected: {formatDisplayDate(formData.date)}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Time</label>
                  <div className="relative">
                    <Clock className="absolute left-4 top-3.5 w-4 h-4 text-slate-400" />
                    <input 
                      type="time"
                      name="time"
                      value={formData.time}
                      onChange={handleInputChange}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-12 pr-4 py-3 text-sm focus:ring-2 focus:ring-brand-primary outline-none"
                    />
                  </div>
                  {formData.time && (
                    <p className="text-[10px] font-bold text-brand-primary ml-1">Selected: {formatDisplayTime(formData.time)}</p>
                  )}
                </div>
            </div>

            {/* Mock Map Placeholder */}
            <div className="mt-10 p-6 bg-slate-900 rounded-[32px] overflow-hidden relative group">
              <div className="absolute inset-0 bg-brand-primary/10 mix-blend-overlay pointer-events-none" />
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-brand-secondary animate-pulse" />
                  <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-slate-400">Live Route Simulation</span>
                </div>
                <div className="px-2 py-1 bg-slate-800 rounded text-[10px] font-mono text-slate-300">EST: 24 MIN</div>
              </div>
              
              <svg viewBox="0 0 400 150" className="w-full h-32 text-brand-primary/20">
                <path d="M50,75 C150,20 250,130 350,75" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="8 4" />
                <motion.circle 
                  cx="50" cy="75" r="4" fill="#3b82f6" 
                  animate={{ scale: [1, 1.5, 1] }} 
                  transition={{ repeat: Infinity, duration: 2 }}
                />
                <motion.circle 
                  cx="350" cy="75" r="4" fill="#10b981" 
                  animate={{ scale: [1, 1.5, 1] }} 
                  transition={{ repeat: Infinity, duration: 2, delay: 1 }}
                />
                <circle cx="200" cy="75" r="2" fill="#475569" opacity="0.3" />
              </svg>

              <div className="flex justify-between mt-4">
                <div className="text-center">
                  <p className="text-[10px] font-bold text-slate-500 uppercase">A</p>
                  <p className="text-xs font-semibold text-white truncate max-w-[100px]">{formData.from || 'Start'}</p>
                </div>
                <div className="text-center">
                  <p className="text-[10px] font-bold text-slate-500 uppercase">B</p>
                  <p className="text-xs font-semibold text-white truncate max-w-[100px]">{formData.to || 'End'}</p>
                </div>
              </div>
            </div>

            <div className="mt-10 flex justify-end">
              <button 
                onClick={nextStep}
                disabled={!formData.from || !formData.to || !formData.date || !formData.time}
                className="bg-brand-primary text-white px-8 py-3 rounded-2xl font-bold flex items-center gap-2 hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-xl shadow-brand-primary/20"
              >
                Vehicle Info
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="uniride-card p-8"
          >
            <div className="flex items-center gap-2 mb-6 text-brand-primary">
              <Car className="w-5 h-5 font-bold" />
              <h3 className="font-bold text-lg">Vehicle & Preferences</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Vehicle Type</label>
                  <div className="grid grid-cols-3 gap-2">
                    {(['Car', 'Bike', 'Scooty'] as const).map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => handleVehicleTypeChange(type)}
                        className={`py-3 rounded-xl border-2 font-bold transition-all text-sm ${
                          formData.vehicleType === type
                            ? 'bg-brand-primary border-brand-primary text-white shadow-lg'
                            : 'border-slate-200 text-slate-400 hover:border-brand-primary/50'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Vehicle Model</label>
                  <div className="relative">
                    <select 
                      name="carModel"
                      value={formData.carModel}
                      onChange={handleInputChange}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-brand-primary outline-none"
                    >
                      <option value="">Select or type model</option>
                      {VEHICLES[formData.vehicleType === 'Car' ? 'Cars' : formData.vehicleType === 'Bike' ? 'Bikes' : 'Scooties'].map(v => (
                        <option key={v} value={v}>{v}</option>
                      ))}
                    </select>
                  </div>
                  <input 
                    type="text"
                    name="carModel"
                    placeholder="Or type custom model..."
                    value={formData.carModel}
                    onChange={handleInputChange}
                    className="w-full mt-2 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-brand-primary outline-none"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Vehicle Color</label>
                  <input 
                    type="text"
                    name="carColor"
                    placeholder="e.g. White"
                    value={formData.carColor}
                    onChange={handleInputChange}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-brand-primary outline-none"
                  />
                </div>
              </div>

              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Available Seats</label>
                  <div className="flex flex-wrap items-center gap-4">
                    {(formData.vehicleType === 'Car' ? [1, 2, 3, 4] : [1]).map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setFormData(prev => ({ ...prev, seatsAvailable: n.toString() }))}
                        className={`w-12 h-12 rounded-xl border-2 font-bold transition-all ${
                          formData.seatsAvailable === n.toString()
                            ? 'bg-brand-primary border-brand-primary text-white shadow-lg'
                            : 'border-slate-200 text-slate-400 hover:border-brand-primary hover:text-brand-primary'
                        }`}
                      >
                        {n}
                      </button>
                    ))}
                  </div>
                  {formData.vehicleType !== 'Car' && (
                    <p className="text-[10px] text-slate-400">Only 1 seat available for {formData.vehicleType}.</p>
                  )}
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Safety Preference</label>
                  <div className="grid grid-cols-3 gap-2">
                    {['All', 'Male', 'Female'].map((pref) => (
                      <button
                        key={pref}
                        type="button"
                        onClick={() => setFormData(prev => ({ ...prev, genderSpecific: pref }))}
                        className={`text-xs px-2 py-3 rounded-xl border-2 font-bold transition-all ${
                          formData.genderSpecific === pref
                            ? 'bg-brand-secondary border-brand-secondary text-white shadow-lg'
                            : 'border-slate-200 text-slate-400 hover:border-brand-secondary hover:text-brand-secondary'
                        }`}
                      >
                        {pref === 'All' ? 'Mixed' : pref}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 flex justify-between">
              <button 
                onClick={prevStep}
                className="text-slate-400 px-8 py-3 rounded-2xl font-bold flex items-center gap-2 hover:bg-slate-50 transition-all"
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </button>
              <button 
                onClick={nextStep}
                disabled={!formData.carModel || !formData.carColor}
                className="bg-brand-primary text-white px-8 py-3 rounded-2xl font-bold flex items-center gap-2 hover:scale-105 transition-all disabled:opacity-50 shadow-xl shadow-brand-primary/20"
              >
                Pricing
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div
            key="step3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="uniride-card p-8"
          >
            <div className="flex items-center gap-2 mb-6 text-brand-primary">
              <Banknote className="w-5 h-5 font-bold" />
              <h3 className="font-bold text-lg">Final Details</h3>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="bg-brand-primary/5 p-6 rounded-2xl border border-brand-primary/10">
                <div className="flex gap-4 mb-6">
                  <div className="p-3 bg-brand-primary rounded-xl shrink-0">
                    <Info className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-primary mb-1">Recommended Pricing</h4>
                    <p className="text-sm text-brand-primary/70 leading-relaxed">
                      Based on your distance from {formData.from} to {formData.to}, we recommend setting the price between <b>PKR 150 - 250</b> per seat.
                    </p>
                  </div>
                </div>

                <div className="space-y-4 max-w-sm">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Price per seat (PKR)</label>
                  <div className="relative group">
                    <span className="absolute left-4 top-3.5 font-bold text-slate-400 pointer-events-none group-focus-within:text-brand-primary transition-colors">PKR</span>
                    <input 
                      type="number"
                      name="price"
                      placeholder="e.g. 200"
                      required
                      value={formData.price}
                      onChange={handleInputChange}
                      className="w-full bg-white border border-slate-250 rounded-xl pl-14 pr-4 py-3 text-lg font-bold text-brand-primary outline-none focus:ring-4 focus:ring-brand-primary/10 transition-all"
                    />
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {[100, 150, 200, 250, 300].map(p => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => handlePriceQuickSelect(p)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${
                          formData.price === p.toString()
                            ? 'bg-brand-primary border-brand-primary text-white'
                            : 'bg-white border-slate-200 text-slate-500 hover:border-brand-primary/50'
                        }`}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Additional Instructions (Optional)</label>
                <textarea 
                  name="description"
                  rows={4}
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="e.g. Please wait near the main gate. I will be in a white Civic."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-brand-primary"
                />
              </div>

              <div className="flex items-center gap-4 p-4 bg-yellow-50 rounded-2xl border border-yellow-100 text-yellow-800 text-sm">
                <ShieldCheck className="w-5 h-5 shrink-0" />
                <p>By posting this ride, you agree to our safety guidelines and confirm that you have a valid driving license and student ID.</p>
              </div>

              <div className="mt-8 flex justify-between">
                <button 
                  type="button"
                  onClick={prevStep}
                  className="text-slate-400 px-8 py-3 rounded-2xl font-bold flex items-center gap-2 hover:bg-slate-50 transition-all"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back
                </button>
                <button 
                  type="submit"
                  className="bg-brand-secondary text-white px-10 py-4 rounded-2xl font-bold transition-all hover:scale-105 active:scale-95 shadow-xl shadow-brand-secondary/20"
                >
                  Publish Ride
                </button>
              </div>
            </form>
          </motion.div>
        )}

        {step === 4 && (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="uniride-card p-12 text-center"
          >
            <div className="w-20 h-20 bg-brand-secondary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="text-brand-secondary w-12 h-12" />
            </div>
            <h3 className="text-2xl font-display font-bold text-slate-900 mb-2">Ride Published Successfully!</h3>
            <p className="text-slate-500 mb-10 max-w-sm mx-auto">
              Your ride from {formData.from} on {formatDisplayDate(formData.date)} at {formatDisplayTime(formData.time)} is now live and visible to students heading to campus.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => setCurrentPage('MyBookings')}
                className="bg-brand-primary text-white px-8 py-3 rounded-2xl font-bold hover:scale-105 transition-all shadow-lg shadow-brand-primary/20"
              >
                View My Rides
              </button>
              <button 
                onClick={() => setCurrentPage('Home')}
                className="bg-slate-100 text-slate-600 px-8 py-3 rounded-2xl font-bold hover:bg-slate-200 transition-all"
              >
                Return Home
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
