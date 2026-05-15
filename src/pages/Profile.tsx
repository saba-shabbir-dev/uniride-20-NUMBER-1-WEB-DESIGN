/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User, 
  Mail, 
  School, 
  ShieldCheck, 
  Upload, 
  Star, 
  CheckCircle2, 
  Camera,
  LogOut,
  MapPin,
  Car
} from 'lucide-react';
import { storage } from '../lib/storage';
import { Page } from '../types';

interface ProfileProps {
  setCurrentPage: (page: Page) => void;
}

export default function Profile({ setCurrentPage }: ProfileProps) {
  const [user, setUser] = useState(storage.getUser());
  const [showUpload, setShowUpload] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);

  const handleUpload = () => {
    setIsUploading(true);
    // Simulate upload delay
    setTimeout(() => {
      setIsUploading(false);
      setUploadSuccess(true);
      const updatedUser = { ...user, isVerified: true };
      storage.updateUser(updatedUser);
      setUser(updatedUser);
    }, 2500);
  };

  const handleSignOut = () => {
    // In a real app we'd clear tokens, here we just navigate to Home
    setCurrentPage('Home');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Profile Card */}
        <div className="md:col-span-1 space-y-6">
          <div className="uniride-card p-8 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-24 gradient-bg -z-10" />
            <div className="relative pt-4 mb-4">
              <div className="w-24 h-24 bg-white rounded-[32px] mx-auto flex items-center justify-center border-4 border-white shadow-xl overflow-hidden group relative">
                {user.avatar ? (
                  <img 
                    src={user.avatar} 
                    alt={user.name} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <span className="text-3xl font-black text-brand-primary group-hover:hidden">{user.name?.[0] || 'U'}</span>
                )}
                <div className="hidden group-hover:flex absolute inset-0 bg-black/40 items-center justify-center transition-all cursor-pointer">
                  <Camera className="text-white w-6 h-6" />
                </div>
              </div>
              {user.isVerified && (
                <div className="absolute bottom-0 right-1/2 translate-x-12 translate-y-2 bg-brand-secondary text-white p-1.5 rounded-full border-4 border-white shadow-lg">
                  <ShieldCheck className="w-4 h-4" />
                </div>
              )}
            </div>
            
            <h3 className="text-xl font-display font-bold text-slate-900">{user?.name || 'Saba Shabbir'}</h3>
            <p className="text-sm text-slate-400 font-medium mb-4">{user?.university || 'GCUF'}</p>
            
            <div className="flex items-center justify-center gap-1 mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`w-4 h-4 ${i < Math.floor(user?.rating || 0) ? 'fill-yellow-400 text-yellow-400' : 'text-slate-200'}`} />
              ))}
              <span className="ml-2 text-xs font-bold text-slate-900">{user?.rating || 0}</span>
            </div>

            <div className="grid grid-cols-3 gap-2 py-4 border-y border-slate-100 mb-6">
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase">Rides</p>
                <p className="font-bold text-slate-900 text-sm">12</p>
              </div>
              <div className="border-x border-slate-100">
                <p className="text-[10px] font-bold text-slate-400 uppercase">Booked</p>
                <p className="font-bold text-slate-900 text-sm">8</p>
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase">Level</p>
                <p className="font-bold text-brand-primary text-sm">Pro</p>
              </div>
            </div>

            <button 
              onClick={handleSignOut}
              className="w-full py-3 text-sm font-bold text-red-500 hover:bg-red-50 rounded-xl transition-all flex items-center justify-center gap-2"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
        </div>

        {/* Details & Verification */}
        <div className="md:col-span-2 space-y-6">
          <div className="uniride-card p-8">
            <h4 className="font-display font-bold text-xl mb-6">Personal Details</h4>
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-slate-50 rounded-xl text-slate-400">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Email Address</p>
                  <p className="text-sm font-semibold text-slate-800">{user?.email || 'N/A'}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="p-3 bg-slate-50 rounded-xl text-slate-400">
                  <School className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">University Roll Number</p>
                  <p className="text-sm font-semibold text-slate-800">{user?.studentId || 'N/A'}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="p-3 bg-slate-50 rounded-xl text-slate-400">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Default Campus</p>
                  <p className="text-sm font-semibold text-slate-800">{user?.university || 'N/A'}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Verification Section */}
          <div className="uniride-card p-8 border-2 border-dashed border-brand-primary/20">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-brand-primary/10 rounded-xl text-brand-primary">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-lg">Student Verification</h4>
                  <p className="text-xs text-slate-400">Required to offer rides and book featured trips.</p>
                </div>
              </div>
              {user.isVerified ? (
                <span className="flex items-center gap-1.5 px-3 py-1 bg-brand-secondary/10 text-brand-secondary rounded-full text-xs font-bold">
                  <CheckCircle2 className="w-4 h-4" />
                  Verified
                </span>
              ) : (
                <span className="flex items-center gap-1.5 px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-bold">
                  Pending
                </span>
              )}
            </div>

            {!user.isVerified && !showUpload && (
              <div className="bg-slate-50 p-6 rounded-[24px] text-center mt-6">
                <p className="text-sm text-slate-600 mb-6">Verify your identity by uploading a clear photo of your University Student ID card.</p>
                <button 
                  onClick={() => setShowUpload(true)}
                  className="bg-brand-primary text-white px-8 py-3 rounded-2xl font-bold flex items-center gap-2 mx-auto hover:bg-brand-primary/90 transition-all shadow-lg shadow-brand-primary/20"
                >
                  <Upload className="w-5 h-5" />
                  Upload Student ID
                </button>
              </div>
            )}

            {showUpload && !uploadSuccess && (
              <div className="mt-6 space-y-6">
                <div className={`border-2 border-dashed rounded-3xl p-12 text-center transition-all ${isUploading ? 'border-brand-primary bg-brand-primary/5' : 'border-slate-300'}`}>
                  {isUploading ? (
                    <div className="flex flex-col items-center">
                      <div className="w-12 h-12 border-4 border-brand-primary border-t-transparent rounded-full animate-spin mb-4" />
                      <p className="text-brand-primary font-bold animate-pulse">Processing document...</p>
                    </div>
                  ) : (
                    <>
                      <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-4 text-slate-400">
                        <Camera className="w-8 h-8" />
                      </div>
                      <p className="text-sm font-medium text-slate-500 mb-6">Drop your ID photo here or click to browse</p>
                      <button 
                        onClick={handleUpload}
                        className="text-brand-primary font-bold hover:underline"
                      >
                        Select a file
                      </button>
                    </>
                  )}
                </div>
                <button 
                  onClick={() => setShowUpload(false)}
                  className="text-xs font-bold text-slate-400 hover:text-slate-600 transition-all"
                >
                  Cancel
                </button>
              </div>
            )}

            {uploadSuccess && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-6 p-6 bg-brand-secondary/5 border border-brand-secondary/20 rounded-3xl"
              >
                <div className="flex gap-4">
                  <div className="p-3 bg-brand-secondary rounded-xl shrink-0">
                    <CheckCircle2 className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h5 className="font-bold text-brand-secondary mb-1">Upload Received</h5>
                    <p className="text-xs text-brand-secondary/70 leading-relaxed">
                      Your document is being reviewed. For prototype purposes, we've marked you as **Verified** instantly!
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
