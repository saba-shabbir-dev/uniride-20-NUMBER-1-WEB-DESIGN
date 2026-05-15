/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Car, Instagram, Twitter, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 py-12 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="col-span-1 md:col-span-1">
          <div className="flex items-center gap-2 mb-4">
            <div className="bg-brand-primary p-2 rounded-xl">
              <Car className="text-white w-5 h-5" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight text-white">
              UniRide
            </span>
          </div>
          <p className="text-sm leading-relaxed">
            Reducing the carbon footprint of university students, one shared ride at a time. Safe, easy, and affordable.
          </p>
        </div>
        
        <div>
          <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-brand-secondary transition-colors">How it works</a></li>
            <li><a href="#" className="hover:text-brand-secondary transition-colors">Safety Guidelines</a></li>
            <li><a href="#" className="hover:text-brand-secondary transition-colors">Help Center</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Legal</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-brand-secondary transition-colors">Terms of Service</a></li>
            <li><a href="#" className="hover:text-brand-secondary transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-brand-secondary transition-colors">Cookie Policy</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Follow Us</h4>
          <div className="flex gap-4">
            <a href="#" className="p-2 bg-slate-800 rounded-lg hover:bg-brand-primary hover:text-white transition-all">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="#" className="p-2 bg-slate-800 rounded-lg hover:bg-brand-primary hover:text-white transition-all">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" className="p-2 bg-slate-800 rounded-lg hover:bg-brand-primary hover:text-white transition-all">
              <Facebook className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto border-t border-slate-800 mt-12 pt-8 text-xs text-center">
        <p>© 2026 UniRide - University Carpooling Interface</p>
      </div>
    </footer>
  );
}
