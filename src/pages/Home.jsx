
import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Star,
  Play,
  Smartphone,
  Users,
  Clock,
  Gift,
  Send,
  TrendingUp,
  Sparkles,
  Eye,
  Award,
  // Removed Zap as it's no longer used for the icon
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';

import PhoneMockup from "../components/landing/PhoneMockup";
import StatsSection from "../components/landing/StatsSection";
import VideoShowcase from "../components/landing/VideoShowcase";
import Testimonials from "../components/landing/Testimonials";

const videoMockups = [
  {
    id: 1,
    image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/68c3c0897b5c72e28f3e957c/a49f3f3b6_2025-09-12120154.png",
    balance: 50,
  },
  {
    id: 2,
    image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/68c3c0897b5c72e28f3e957c/78f2fc6ec_2025-09-12125407.png",
    balance: 100,
  },
  {
    id: 3,
    image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/68c3c0897b5c72e28f3e957c/3a52237b7_2025-09-12132126.png",
    balance: 125,
  },
  {
    id: 4,
    image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/68c3c0897b5c72e28f3e957c/1b5b92d7d_2025-09-12132437.png",
    balance: 200,
  },
];

// Add dummy properties to the new mockups for the showcase component
const showcaseMockups = videoMockups.map(v => ({
    ...v,
    title: "Contenu Exclusif",
    duration: "1:00",
    stars: v.balance / 5, // Example: convert balance to stars for showcase
    category: "Premium"
}));

export default function Home() {
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const [starCount, setStarCount] = useState(videoMockups[0].balance);
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 }); // Initialize with 0s, actual value set by useEffect

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentVideoIndex((prevIndex) => {
        const nextIndex = (prevIndex + 1) % videoMockups.length;
        setStarCount(videoMockups[nextIndex].balance);
        return nextIndex;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Set promotion to end 24 hours from when the component mounts
    const twentyFourHours = 24 * 60 * 60 * 1000;
    const promotionEndTime = new Date().getTime() + twentyFourHours;

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = promotionEndTime - now;

      if (distance < 0) {
        clearInterval(timer);
        setTimeLeft({ hours: 0, minutes: 0, seconds: 0 });
      } else {
        setTimeLeft({
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000),
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (time) => String(time).padStart(2, '0');

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-gray-900/80 backdrop-blur-md border-b border-rose-800/50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-rose-600 to-red-700 flex items-center justify-center">
                <Play className="w-5 h-5 text-white fill-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-rose-500 via-red-500 to-rose-600 bg-clip-text text-transparent">
                Vidoza
              </span>
            </div>
            <div className="flex items-center gap-4">
              <a href="https://t.me/your_telegram_bot" target="_blank" className="bg-gradient-to-r from-rose-600 to-red-700 hover:from-rose-700 hover:to-red-800 text-white font-semibold gap-2 shadow-lg shadow-rose-600/30 px-4 py-2 rounded-full flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
                  <span className="ml-2">Rejoindre</span>
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Timer Section - Right after navigation */}
      <section className="pt-20 sm:pt-24 pb-6 sm:pb-8 px-6 bg-gradient-to-b from-stone-950 to-gray-900 border-b border-rose-800/50">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-2 sm:space-y-4"
          >
            <h2 className="text-base sm:text-xl lg:text-2xl font-bold text-rose-400">
              Offre exclusive limitée se termine dans :
            </h2>
            
            <div className="flex justify-center items-baseline gap-x-1 sm:gap-x-2 lg:gap-x-4" style={{fontVariantNumeric: 'tabular-nums'}}>
                <div className="text-center">
                    <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-rose-300">{formatTime(timeLeft.hours)}</div>
                    <div className="text-[10px] sm:text-xs text-gray-400 mt-1">Heures</div>
                </div>
                <div className="text-lg sm:text-xl lg:text-2xl font-bold text-rose-700 pb-3 sm:pb-4 lg:pb-5">:</div>
                <div className="text-center">
                    <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-rose-300">{formatTime(timeLeft.minutes)}</div>
                    <div className="text-[10px] sm:text-xs text-gray-400 mt-1">Minutes</div>
                </div>
                <div className="text-lg sm:text-xl lg:text-2xl font-bold text-rose-700 pb-3 sm:pb-4 lg:pb-5">:</div>
                <div className="text-center">
                    <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-rose-300">{formatTime(timeLeft.seconds)}</div>
                    <div className="text-[10px] sm:text-xs text-gray-400 mt-1">Secondes</div>
                </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Hero Section */}
      <section className={`relative pt-12 pb-20 px-6 overflow-hidden text-center`}>
        <div className="max-w-4xl mx-auto flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="w-full"
            >
                <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold leading-tight text-gray-100">
                  Monétisez Votre Temps Libre.
                  <span className="bg-gradient-to-r from-rose-500 via-red-500 to-rose-600 bg-clip-text text-transparent block animate-pulse">
                    Regardez – Gagnez – Profitez.
                  </span>
                </h1>

                <p className="text-base sm:text-lg lg:text-xl text-gray-400 leading-relaxed max-w-2xl mx-auto mt-4 lg:mt-6">
                  Transformez chaque minute libre en revenus réels. Gagnez de l'argent en regardant des vidéos tendances directement sur Telegram.
                </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative my-8 lg:my-12"
            >
              <PhoneMockup
                currentVideo={videoMockups[currentVideoIndex]}
                balance={starCount}
              />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-4 justify-center"
            >
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-rose-600 to-red-700 hover:from-rose-700 hover:to-red-800 text-white font-semibold gap-2 shadow-lg shadow-rose-600/30 rounded-full px-8 py-4"
                  onClick={() => window.open('https://t.me/your_telegram_bot', '_blank')}
                >
                  <Send className="w-5 h-5" />
                  Commencer à Gagner
                </Button>
            </motion.div>
        </div>

        {/* Background decorations */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-rose-800/10 to-red-900/10 rounded-full blur-3xl" />
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-gradient-to-r from-red-800/10 to-rose-900/10 rounded-full blur-2xl" />
        <div className="absolute bottom-1/4 left-1/4 w-48 h-48 bg-gradient-to-r from-rose-900/5 to-red-900/5 rounded-full blur-xl" />
      </section>

      <StatsSection />
      
      <VideoShowcase videos={showcaseMockups} />

      <Testimonials />

      {/* CTA Section */}
      <section className="py-20 px-6 bg-stone-950 relative overflow-hidden border-t border-rose-800/50">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-100">
              Prêt à Commencer Votre Aventure Lucrative ?
              <span className="bg-gradient-to-r from-rose-500 via-red-500 to-rose-600 bg-clip-text text-transparent">
                
              </span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Rejoignez une communauté où le temps équivaut à l'argent. Commencez à monétiser vos vues dès aujourd'hui.
            </p>
            <Button
              size="lg"
              className="bg-gradient-to-r from-rose-600 to-red-700 hover:from-rose-700 hover:to-red-800 text-white font-semibold gap-2 text-lg px-8 py-4 shadow-2xl shadow-rose-600/40 rounded-full"
              onClick={() => window.open('https://t.me/your_telegram_bot', '_blank')}
            >
              <Send className="w-5 h-5" />
              Obtenir le Bonus
            </Button>
          </motion.div>
        </div>

        {/* Background animation */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-rose-800/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-red-900/10 rounded-full blur-3xl animate-pulse delay-1000" />
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 bg-stone-950 border-t border-rose-800/50">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-rose-600 to-red-700 flex items-center justify-center">
                <Play className="w-5 h-5 text-white fill-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-rose-500 via-red-500 to-rose-600 bg-clip-text text-transparent">
                Vidoza
              </span>
            </div>
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="flex gap-6 text-gray-400">
                <Link to={createPageUrl('PrivacyPolicy')} className="hover:text-rose-400 transition-colors">Politique de confidentialité</Link>
                <Link to={createPageUrl('TermsOfUse')} className="hover:text-rose-400 transition-colors">Conditions d'utilisation</Link>
              </div>
              <div className="text-gray-500">
                © 2025 Vidoza. Tous droits réservés.
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
