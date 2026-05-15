/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Car, Search, PlusCircle, User, BookCheck, Bell, MessageSquare, Home as HomeIcon, CheckCircle2, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Page, Booking } from '../types';
import { storage } from '../lib/storage';

interface NavbarProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
  hasNotification?: boolean;
  onOpenChat?: () => void;
  onClearNotifications?: () => void;
}

export default function Navbar({ 
  currentPage, 
  setCurrentPage, 
  hasNotification, 
  onOpenChat,
  onClearNotifications 
}: NavbarProps) {
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const bookings = storage.getBookings();
  const latestBooking = bookings[0];
  const rides = storage.getRides();
  const latestRide = rides.find(r => r.id === latestBooking?.rideId);

  const navItems = [
    { id: 'Home', label: 'Home', icon: HomeIcon },
    { id: 'FindRide', label: 'Find a Ride', icon: Search },
    { id: 'OfferRide', label: 'Offer a Ride', icon: PlusCircle },
    { id: 'MyBookings', label: 'Dashboard', icon: BookCheck },
  ];

  return (
    <nav className="sticky top-0 z-50 glass-morphism px-4 py-3 sm:px-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => setCurrentPage('Home')}
        >
          <div className="bg-brand-primary p-2 rounded-xl">
            <Car className="text-white w-6 h-6" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight text-brand-primary hidden sm:block">
            UniRide
          </span>
        </div>

        <div className="flex items-center gap-1 sm:gap-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentPage(item.id as Page)}
                className={`flex items-center gap-2 px-3 py-2 rounded-xl transition-all duration-200 group relative ${
                  isActive 
                    ? 'bg-brand-primary text-white' 
                    : 'text-slate-600 hover:bg-slate-100 hover:text-brand-primary'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-slate-500 group-hover:text-brand-primary'}`} />
                <span className="text-sm font-medium hidden lg:block">
                  {item.label}
                </span>
                {isActive && (
                  <motion.div
                    layoutId="nav-pill"
                    className="absolute inset-0 bg-brand-primary rounded-xl -z-10"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </button>
            );
          })}

          <div className="w-px h-6 bg-slate-200 mx-1 hidden sm:block" />

          <div className="flex items-center gap-1">
            <div className="relative">
              <button 
                onClick={() => {
                  setIsNotifOpen(!isNotifOpen);
                  if (hasNotification) onClearNotifications?.();
                }}
                className={`p-2 rounded-xl relative group transition-all ${isNotifOpen ? 'bg-slate-100 text-brand-primary' : 'text-slate-500 hover:bg-slate-100'}`}
              >
                <Bell className="w-5 h-5 group-hover:text-brand-primary" />
                {hasNotification && (
                  <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 border-2 border-white rounded-full" />
                )}
              </button>

              <AnimatePresence>
                {isNotifOpen && (
                  <>
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="fixed inset-0 z-10"
                      onClick={() => setIsNotifOpen(false)}
                    />
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute right-0 mt-2 w-72 bg-white rounded-2xl shadow-2xl border border-slate-100 z-20 overflow-hidden"
                    >
                      <div className="p-4 border-b border-slate-100 bg-slate-50/50">
                        <h4 className="font-bold text-slate-800 text-sm">Notifications</h4>
                      </div>
                      <div className="max-h-64 overflow-y-auto">
                        {latestBooking ? (
                          <div className="p-4 hover:bg-slate-50 transition-colors border-b border-slate-50">
                            <div className="flex gap-3">
                              <div className="p-2 bg-emerald-100 text-emerald-600 rounded-lg h-fit">
                                <CheckCircle2 className="w-4 h-4" />
                              </div>
                              <div>
                                <p className="text-xs font-bold text-slate-900 mb-1">Ride Confirmed</p>
                                <p className="text-[11px] text-slate-500 leading-relaxed font-medium">
                                  Your trip with <span className="text-brand-primary font-bold">{latestRide?.driverName || 'a driver'}</span> is scheduled!
                                </p>
                              </div>
                            </div>
                          </div>
                        ) : (
                          <div className="p-8 text-center">
                            <p className="text-xs font-medium text-slate-400">No new notifications</p>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
            
            <button 
              onClick={onOpenChat}
              className="p-2 text-slate-500 hover:bg-slate-100 rounded-xl group transition-all"
            >
              <MessageSquare className="w-5 h-5 group-hover:text-brand-primary" />
            </button>

            <button
              onClick={() => setCurrentPage('Profile')}
              className={`flex items-center gap-2 px-3 py-2 rounded-xl transition-all duration-200 group relative ${
                currentPage === 'Profile'
                  ? 'bg-brand-primary text-white' 
                  : 'text-slate-600 hover:bg-slate-100 hover:text-brand-primary'
              }`}
            >
              <div className="w-5 h-5 rounded-full overflow-hidden flex items-center justify-center relative">
                {storage.getUser()?.avatar ? (
                  <img src={storage.getUser().avatar} alt="Profile" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                ) : (
                  <User className={`w-5 h-5 ${currentPage === 'Profile' ? 'text-white' : 'text-slate-500 group-hover:text-brand-primary'}`} />
                )}
              </div>
              {storage.getUser()?.isVerified && (
                <div className="absolute -top-1 -right-1 bg-brand-secondary text-white p-0.5 rounded-full border border-white shadow-sm">
                  <ShieldCheck className="w-2 h-2" />
                </div>
              )}
              <span className="text-sm font-medium hidden lg:block">Profile</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
