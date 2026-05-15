/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Page } from './types';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import FindRide from './pages/FindRide';
import OfferRide from './pages/OfferRide';
import Profile from './pages/Profile';
import MyBookings from './pages/MyBookings';
import Landing from './pages/Landing';
import Signup from './pages/Signup';
import Login from './pages/Login';
import OTPVerify from './pages/OTPVerify';
import IDVerification from './pages/IDVerification';
import ChatSidebar from './components/ChatSidebar';
import { motion, AnimatePresence } from 'motion/react';
import { storage } from './lib/storage';
import { CheckCircle2, Info } from 'lucide-react';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('Landing');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showIdentityVerif, setShowIdentityVerif] = useState(false);
  const [pendingPage, setPendingPage] = useState<Page | null>(null);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatDriver, setChatDriver] = useState<{name: string, avatar?: string} | undefined>(undefined);
  const [initialChatMessage, setInitialChatMessage] = useState<string | undefined>(undefined);
  const [hasNotification, setHasNotification] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' } | null>(null);
  const [searchFilters, setSearchFilters] = useState({
    from: '',
    to: '',
    date: ''
  });

  // Effect to initialize data on first load
  useEffect(() => {
    const existingUser = storage.getUser();
    storage.getRides();
  }, []);

  const showToast = (message: string, type: 'success' | 'info' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  const handleBookSuccess = () => {
    setHasNotification(true);
    const latestBooking = storage.getBookings()[0];
    const rides = storage.getRides();
    const latestRide = rides.find(r => r.id === latestBooking?.rideId);
    const driverName = latestRide?.driverName || 'Driver';
    
    // Set up chat for this driver
    setChatDriver({
      name: driverName,
      avatar: latestRide?.driverAvatar
    });
    setInitialChatMessage(`System: You have successfully booked a ride with ${driverName}. You can now coordinate your pickup.`);
    
    showToast('Success! Your ride has been booked. Check notifications for details.');
  };

  const handleLoginSuccess = () => {
    const user = storage.getUser();
    storage.updateUser({
      ...user,
      name: 'Saba Shabbir',
      university: 'Government College University Faisalabad (GCUF)'
    });
    setIsLoggedIn(true);
    setCurrentPage('Home');
  };

  const handleOTPSuccess = () => {
    // Reset to demo user for identity preservation as requested
    const demoUser = {
      ...storage.getUser(),
      name: 'Saba Shabbir',
      university: 'Government College University Faisalabad (GCUF)',
      isVerified: false 
    };
    storage.updateUser(demoUser);
    setIsLoggedIn(true);
    setCurrentPage('Home');
    showToast('Registration successful! Welcome to UniRide.');
  };

  const handleIdentityVerifSuccess = () => {
    const user = storage.getUser();
    storage.updateUser({ ...user, isVerified: true });
    setShowIdentityVerif(false);
    if (pendingPage) {
      setCurrentPage(pendingPage);
      setPendingPage(null);
    }
    showToast('Identity verified successfully!', 'success');
  };

  const handleOpenPage = (page: Page) => {
    const user = storage.getUser();
    if ((page === 'FindRide' || page === 'OfferRide') && !user.isVerified) {
      setPendingPage(page);
      setShowIdentityVerif(true);
      return;
    }
    setCurrentPage(page);
  };

  const handleOpenChat = (driver?: {name: string, avatar?: string}) => {
    const user = storage.getUser();
    if (!user.isVerified) {
      setShowIdentityVerif(true);
      return;
    }
    if (driver) {
      setChatDriver(driver);
    }
    setIsChatOpen(true);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'Landing':
        return <Landing setCurrentPage={setCurrentPage} />;
      case 'Signup':
        return <Signup setCurrentPage={setCurrentPage} />;
      case 'Login':
        return <Login setCurrentPage={setCurrentPage} onSuccess={handleLoginSuccess} />;
      case 'OTP':
        return <OTPVerify setCurrentPage={setCurrentPage} onSuccess={handleOTPSuccess} />;
      case 'Home':
        return (
          <Home 
            setCurrentPage={handleOpenPage} 
            setSearchFilters={setSearchFilters} 
          />
        );
      case 'FindRide':
        return (
          <FindRide 
            setCurrentPage={handleOpenPage} 
            searchFilters={searchFilters}
            onBookSuccess={handleBookSuccess}
            onOpenChat={handleOpenChat}
          />
        );
      case 'OfferRide':
        return <OfferRide setCurrentPage={handleOpenPage} />;
      case 'MyBookings':
        return <MyBookings setCurrentPage={handleOpenPage} />;
      case 'Profile':
        return <Profile setCurrentPage={handleOpenPage} />;
      default:
        return <Home setCurrentPage={handleOpenPage} setSearchFilters={setSearchFilters} />;
    }
  };

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  return (
    <div className="flex flex-col min-h-screen">
      {isLoggedIn && (
        <Navbar 
          currentPage={currentPage} 
          setCurrentPage={handleOpenPage} 
          hasNotification={hasNotification}
          onOpenChat={() => handleOpenChat()}
          onClearNotifications={() => setHasNotification(false)}
        />
      )}
      
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {isLoggedIn && <Footer />}

      <AnimatePresence>
        {showIdentityVerif && (
          <IDVerification 
            onSuccess={handleIdentityVerifSuccess}
            onClose={() => setShowIdentityVerif(false)}
          />
        )}
      </AnimatePresence>

      <ChatSidebar 
        isOpen={isChatOpen} 
        onClose={() => setIsChatOpen(false)} 
        driverName={chatDriver?.name}
        driverAvatar={chatDriver?.avatar}
        initialMessage={initialChatMessage}
      />

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -50, x: '-50%' }}
            animate={{ opacity: 1, y: 20, x: '-50%' }}
            exit={{ opacity: 0, y: -50, x: '-50%' }}
            className="fixed top-20 left-1/2 z-[100] w-full max-w-md px-4"
          >
            <div className={`flex items-center gap-3 p-4 rounded-2xl shadow-2xl border ${
              toast.type === 'success' 
                ? 'bg-emerald-600 border-emerald-500 text-white' 
                : 'bg-brand-primary border-brand-primary text-white'
            }`}>
              <div className="p-2 bg-white/20 rounded-xl">
                {toast.type === 'success' ? <CheckCircle2 className="w-6 h-6" /> : <Info className="w-6 h-6" />}
              </div>
              <p className="font-bold text-sm leading-tight">{toast.message}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
