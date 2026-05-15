/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { Send, X, MessageSquare, User } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ChatSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  driverName?: string;
  driverAvatar?: string;
  initialMessage?: string;
}

interface Message {
  id: string;
  text: string;
  sender: 'me' | 'other' | 'system';
  timestamp: Date;
}

export default function ChatSidebar({ isOpen, onClose, driverName, driverAvatar, initialMessage }: ChatSidebarProps) {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', text: 'Hi! Is the ride still available?', sender: 'other', timestamp: new Date() },
    { id: '2', text: 'Yes, it is! Where are you located?', sender: 'me', timestamp: new Date() },
  ]);

  useEffect(() => {
    if (isOpen && initialMessage) {
      const hasSystemMessage = messages.some(m => m.text === initialMessage);
      if (!hasSystemMessage) {
        setMessages(prev => [
          ...prev,
          { id: `sys-${Date.now()}`, text: initialMessage, sender: 'system', timestamp: new Date() }
        ]);
      }
    }
  }, [isOpen, initialMessage]);
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'me',
      timestamp: new Date(),
    };

    setMessages([...messages, newMessage]);
    setInputText('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[60]"
          />

          {/* Sidebar */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-sm bg-white shadow-2xl z-[70] flex flex-col"
          >
            {/* Header */}
            <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-brand-primary text-white">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center overflow-hidden">
                    {driverAvatar ? (
                      <img src={driverAvatar} alt={driverName} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    ) : (
                      <User className="w-6 h-6" />
                    )}
                  </div>
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-brand-primary rounded-full" />
                </div>
                <div>
                  <h3 className="font-bold">{driverName || 'UniRide Support'}</h3>
                  <p className="text-[10px] text-white/70 uppercase tracking-wider font-medium">Online Now</p>
                </div>
              </div>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-white/20 rounded-full transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50">
              <div className="text-center py-2">
                <span className="text-[10px] font-bold text-slate-400 bg-white px-3 py-1 rounded-full border border-slate-100 shadow-sm">
                  TODAY
                </span>
              </div>
              
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className={`flex ${
                    msg.sender === 'system' ? 'justify-center py-2' : 
                    msg.sender === 'me' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  <div className={`${
                    msg.sender === 'system' 
                      ? 'bg-amber-50 text-amber-700 border border-amber-100 px-4 py-2 rounded-xl text-xs font-medium text-center max-w-[90%]' 
                      : `max-w-[80%] p-3 rounded-2xl text-sm shadow-sm ${
                        msg.sender === 'me' 
                          ? 'bg-brand-primary text-white rounded-br-none' 
                          : 'bg-white text-slate-800 rounded-bl-none border border-slate-100'
                      }`
                  }`}>
                    {msg.text}
                    {msg.sender !== 'system' && (
                      <div className={`text-[10px] mt-1 text-right ${msg.sender === 'me' ? 'text-white/60' : 'text-slate-400'}`}>
                        {msg.timestamp.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 border-t border-slate-100 bg-white">
              <form onSubmit={handleSend} className="flex gap-2">
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Type a message..."
                  className="flex-1 bg-slate-100 border-none rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-brand-primary outline-none"
                />
                <button
                  type="submit"
                  className="p-2 bg-brand-primary text-white rounded-xl hover:scale-105 active:scale-95 transition-all shadow-md shadow-brand-primary/20"
                >
                  <Send className="w-5 h-5" />
                </button>
              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
