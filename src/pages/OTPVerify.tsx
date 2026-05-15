/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { Mail, ArrowRight, RefreshCw, CheckCircle2 } from 'lucide-react';
import { Page } from '../types';

interface OTPVerifyProps {
  setCurrentPage: (page: Page) => void;
  onSuccess: () => void;
}

export default function OTPVerify({ setCurrentPage, onSuccess }: OTPVerifyProps) {
  const [otp, setOtp] = useState(['', '', '', '']);
  const [isVerifying, setIsVerifying] = useState(false);
  const inputs = useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = (element: HTMLInputElement, index: number) => {
    if (isNaN(Number(element.value))) return false;

    setOtp([...otp.map((d, idx) => (idx === index ? element.value : d))]);

    if (element.nextSibling && element.value !== '') {
      (element.nextSibling as HTMLInputElement).focus();
    }
  };

  useEffect(() => {
    if (otp.every(v => v !== '')) {
      handleVerify();
    }
  }, [otp]);

  const handleVerify = async () => {
    setIsVerifying(true);
    // Simulate verification
    await new Promise(resolve => setTimeout(resolve, 1500));
    onSuccess();
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-white rounded-[40px] shadow-2xl border border-slate-100 p-8 md:p-12"
      >
        <div className="w-16 h-16 bg-brand-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <Mail className="w-8 h-8 text-brand-primary" />
        </div>
        
        <h2 className="text-3xl font-display font-bold text-slate-900 mb-4">Verify Email</h2>
        <p className="text-slate-500 font-medium mb-10 leading-relaxed px-4">
          OTP sent to your university email. <br />
          Please enter the 4-digit code below.
        </p>

        <div className="flex gap-4 justify-center mb-10">
          {otp.map((data, index) => (
            <input
              key={index}
              type="text"
              maxLength={1}
              ref={(el) => (inputs.current[index] = el)}
              value={data}
              onChange={(e) => handleChange(e.target, index)}
              onFocus={(e) => e.target.select()}
              className="w-16 h-20 bg-slate-50 border-2 border-slate-200 rounded-2xl text-center text-3xl font-display font-bold text-brand-primary focus:border-brand-primary focus:ring-4 focus:ring-brand-primary/10 outline-none transition-all shadow-sm"
              disabled={isVerifying}
            />
          ))}
        </div>

        {isVerifying ? (
          <div className="flex flex-col items-center gap-4 text-brand-primary">
            <RefreshCw className="w-8 h-8 animate-spin" />
            <span className="font-bold tracking-widest text-xs uppercase">Verifying Code...</span>
          </div>
        ) : (
          <div className="space-y-6">
            <button
              onClick={() => {}}
              className="text-slate-400 font-bold text-sm hover:text-brand-primary transition-colors flex items-center justify-center gap-2 mx-auto"
            >
              <RefreshCw className="w-4 h-4" />
              Resend OTP
            </button>
            <button
              onClick={() => setCurrentPage('Signup')}
              className="text-slate-400 font-medium text-xs hover:underline"
            >
              Changed your email? Go back
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}
