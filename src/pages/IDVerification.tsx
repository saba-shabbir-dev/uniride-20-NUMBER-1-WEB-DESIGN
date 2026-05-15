/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, ShieldCheck, Upload, AlertCircle, CheckCircle2, RefreshCw, X } from 'lucide-react';
import { Page } from '../types';

interface IDVerificationProps {
  onSuccess: () => void;
  onClose?: () => void;
}

export default function IDVerification({ onSuccess, onClose }: IDVerificationProps) {
  const [status, setStatus] = useState<'initial' | 'uploading' | 'scanning' | 'verified'>('initial');
  const [uploadProgress, setUploadProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleCapture = () => {
    fileInputRef.current?.click();
  };

  const onFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      startVerification();
    }
  };

  const startVerification = async () => {
    setStatus('uploading');
    
    // Simulate upload progress
    for (let i = 0; i <= 100; i += 10) {
      setUploadProgress(i);
      await new Promise(r => setTimeout(r, 100));
    }

    setStatus('scanning');
    // Simulate AI scanning
    await new Promise(r => setTimeout(r, 3000));
    
    setStatus('verified');
    // Final delay before redirect/success
    await new Promise(r => setTimeout(r, 1500));
    onSuccess();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 sm:p-0">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
        onClick={onClose}
      />
      
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="relative w-full max-w-xl bg-white rounded-[48px] shadow-2xl overflow-hidden border border-white/20"
      >
        {onClose && (
          <button 
            onClick={onClose}
            className="absolute top-8 right-8 p-3 hover:bg-slate-100 rounded-2xl transition-colors z-10"
          >
            <X className="w-6 h-6 text-slate-400" />
          </button>
        )}

        <div className="p-8 md:p-12">
          {status === 'verified' ? (
            <div className="text-center py-10">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner"
              >
                <CheckCircle2 className="w-12 h-12" />
              </motion.div>
              <h2 className="text-4xl font-display font-bold text-slate-900 mb-4">Identity Verified!</h2>
              <p className="text-slate-500 font-medium text-lg">Your student ID card has been successfully validated.</p>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-4 mb-10">
                <div className="w-14 h-14 bg-brand-primary/10 rounded-2xl flex items-center justify-center">
                  <ShieldCheck className="w-8 h-8 text-brand-primary" />
                </div>
                <div>
                  <h2 className="text-2xl font-display font-bold text-slate-900">Verify Your Identity</h2>
                  <p className="text-sm text-slate-400 font-bold uppercase tracking-widest mt-1">SECURE-UNI PROTOTYPE</p>
                </div>
              </div>

              <div className="space-y-8">
                <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-[32px] p-2 aspect-[4/3] flex flex-col items-center justify-center relative overflow-hidden group">
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    className="hidden" 
                    accept="image/*"
                    onChange={onFileSelect}
                  />

                  {status === 'initial' ? (
                    <button 
                      onClick={handleCapture}
                      className="flex flex-col items-center gap-6 group"
                    >
                      <div className="w-24 h-24 bg-white rounded-[32px] shadow-xl shadow-slate-200/50 flex items-center justify-center group-hover:scale-110 transition-transform duration-500 ring-4 ring-transparent group-hover:ring-brand-primary/10">
                        <Camera className="w-10 h-10 text-brand-primary" />
                      </div>
                      <div className="text-center">
                        <p className="font-bold text-xl text-slate-800 mb-2">Capture Student ID</p>
                        <p className="text-slate-400 text-sm font-medium">Click to scan front side of your GCUF Card</p>
                      </div>
                    </button>
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-12 text-center">
                      <div className="w-full max-w-xs">
                        <div className="flex justify-between items-end mb-4">
                          <p className="font-bold text-slate-900 text-sm">
                            {status === 'uploading' ? 'Uploading Image...' : 'Scanning ID Card...'}
                          </p>
                          <p className="text-xs font-mono font-bold text-brand-primary">
                            {status === 'uploading' ? `${uploadProgress}%` : 'AI PROCESSING'}
                          </p>
                        </div>
                        <div className="h-3 w-full bg-slate-200 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ 
                              width: status === 'uploading' ? `${uploadProgress}%` : '100%' 
                            }}
                            className={`h-full ${status === 'scanning' ? 'bg-brand-primary animate-pulse' : 'bg-brand-primary'}`}
                          />
                        </div>
                        {status === 'scanning' && (
                          <div className="mt-8 flex items-center justify-center gap-3 text-brand-primary">
                            <RefreshCw className="w-5 h-5 animate-spin" />
                            <span className="text-xs font-bold uppercase tracking-widest">Validating with GCUF Database...</span>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                  
                  {/* Scanning Laser Effect */}
                  {status === 'scanning' && (
                    <motion.div 
                      initial={{ top: '0%' }}
                      animate={{ top: '100%' }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                      className="absolute left-0 right-0 h-1 bg-brand-primary shadow-[0_0_20px_rgba(var(--brand-primary-rgb),0.5)] z-10"
                    />
                  )}
                </div>

                <div className="bg-amber-50 border border-amber-100 rounded-2xl p-4 flex gap-4">
                  <div className="p-2 bg-white rounded-lg h-fit text-amber-500 shadow-sm">
                    <AlertCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-amber-900">Safety Tip</h4>
                    <p className="text-xs text-amber-700 font-medium leading-relaxed mt-1">
                      Ensure your full name and university department are clearly visible on the ID card photo.
                    </p>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </motion.div>
    </div>
  );
}
