/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Car, Shield, Users, Clock, ArrowRight } from 'lucide-react';
import { Page } from '../types';

interface LandingProps {
  setCurrentPage: (page: Page) => void;
}

export default function Landing({ setCurrentPage }: LandingProps) {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Hero Section */}
      <div className="relative flex-grow flex flex-col items-center justify-center px-6 pt-20 pb-32 overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-brand-primary/5 rounded-full blur-[120px] -z-10" />
        <div className="absolute -bottom-20 left-0 w-[500px] h-[500px] bg-brand-secondary/5 rounded-full blur-[100px] -z-10" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-brand-primary/10 text-brand-primary rounded-full text-xs font-bold uppercase tracking-widest mb-8">
            <Shield className="w-4 h-4" />
            University-Only Network
          </div>
          <h1 className="text-5xl md:text-7xl font-display font-bold text-slate-900 mb-6 leading-tight">
            Ride Together, <br />
            <span className="text-brand-primary">Grow Together.</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 mb-12 max-w-2xl mx-auto leading-relaxed">
            The exclusive carpooling platform for students and faculty. 
            Safe, affordable, and built for your campus community.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => setCurrentPage('Signup')}
              className="w-full sm:w-auto px-8 py-4 bg-brand-primary text-white rounded-2xl font-bold text-lg shadow-xl shadow-brand-primary/20 hover:bg-brand-primary/90 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2 group"
            >
              Get Started
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => setCurrentPage('Login')}
              className="w-full sm:w-auto px-8 py-4 bg-white text-slate-900 rounded-2xl font-bold text-lg border-2 border-slate-200 hover:border-brand-primary/50 hover:bg-slate-50 transition-all"
            >
              Sign In
            </button>
          </div>
        </motion.div>

        {/* Features Floating Grid */}
        <div className="mt-24 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-5xl w-full">
          {[
            { icon: Users, title: 'Student Community', desc: 'Connect with fellow GCUF students heading your way.' },
            { icon: Shield, title: 'Verified Profiles', desc: 'Secure verification using campus ID and university email.' },
            { icon: Clock, title: 'Save Time & Money', desc: 'Split costs and reduce commute stress every single day.' },
          ].map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.1 }}
              className="p-8 bg-white/60 backdrop-blur-md rounded-[32px] border border-white/40 shadow-sm"
            >
              <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-6">
                <feature.icon className="w-6 h-6 text-brand-primary" />
              </div>
              <h3 className="font-display font-bold text-slate-900 mb-2">{feature.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed font-medium">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Trust Banner */}
      <div className="bg-white border-t border-slate-100 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            <div className="text-xl font-display font-bold text-slate-400">GCUF OFFICIAL AFFILIATE</div>
            <div className="text-xl font-display font-bold text-slate-400">PUNJAB SAFE CITIES</div>
            <div className="text-xl font-display font-bold text-slate-400">UNIRIDE SECURE NETWORK</div>
          </div>
        </div>
      </div>
    </div>
  );
}
