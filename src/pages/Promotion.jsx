import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardContent, CardTitle, CardDescription } from '@/components/ui/card';
import { Gift, Clock, Send, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';

export default function PromotionPage() {
  const [timeLeft, setTimeLeft] = useState({ hours: 23, minutes: 59, seconds: 59 });
  const [progress, setProgress] = useState(100);

  useEffect(() => {
    const twentyFourHours = 24 * 60 * 60 * 1000;
    const promotionEndTime = new Date().getTime() + twentyFourHours;

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = promotionEndTime - now;

      if (distance < 0) {
        clearInterval(timer);
        setTimeLeft({ hours: 0, minutes: 0, seconds: 0 });
        setProgress(0);
      } else {
        setTimeLeft({
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000),
        });
        setProgress((distance / twentyFourHours) * 100);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (time) => String(time).padStart(2, '0');

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white flex items-center justify-center p-6 relative overflow-hidden">
      <Link to={createPageUrl('Home')} className="absolute top-6 left-6 z-20">
        <Button variant="outline" className="gap-2 border-yellow-400/50 text-yellow-400 hover:bg-yellow-400/10">
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Button>
      </Link>
      
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative z-10 w-full max-w-2xl"
      >
        <Card className="bg-gray-900/50 border border-yellow-400/30 backdrop-blur-md shadow-2xl shadow-pink-500/20">
          <CardHeader className="text-center">
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-r from-yellow-400 to-pink-500 p-5 shadow-2xl shadow-pink-500/50 flex items-center justify-center"
            >
              <Gift className="w-10 h-10 text-black" />
            </motion.div>
            <CardTitle className="text-4xl font-bold bg-gradient-to-r from-yellow-400 to-pink-500 bg-clip-text text-transparent">
              Exclusive Limited-Time Offer!
            </CardTitle>
            <CardDescription className="text-lg text-gray-300 mt-2">
              This special promotion disappears in...
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-8">
            <div className="space-y-4">
              <div className="flex justify-center items-baseline gap-4 text-5xl font-mono font-bold text-white">
                <div className="text-center">
                  <span>{formatTime(timeLeft.hours)}</span>
                  <p className="text-sm font-sans font-normal text-gray-400">Hours</p>
                </div>
                <span>:</span>
                <div className="text-center">
                  <span>{formatTime(timeLeft.minutes)}</span>
                  <p className="text-sm font-sans font-normal text-gray-400">Minutes</p>
                </div>
                <span>:</span>
                <div className="text-center">
                  <span>{formatTime(timeLeft.seconds)}</span>
                  <p className="text-sm font-sans font-normal text-gray-400">Seconds</p>
                </div>
              </div>

              <div className="w-full bg-gray-700/50 rounded-full h-2.5 overflow-hidden border border-gray-600">
                <motion.div
                  className="bg-gradient-to-r from-yellow-400 to-pink-500 h-full rounded-full"
                  style={{ width: `${progress}%` }}
                  initial={{ width: '100%' }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 1, ease: "linear" }}
                />
              </div>
            </div>

            <div className="text-center space-y-4">
              <p className="text-xl text-white">
                Join today via Telegram and get a massive <span className="font-bold text-yellow-400">500-Point Starting Bonus!</span>
              </p>
              <p className="text-gray-400">Start your journey with a huge advantage. Don't wait!</p>
            </div>
            
            <Button 
              size="lg"
              className="w-full bg-gradient-to-r from-yellow-400 to-pink-500 hover:from-yellow-300 hover:to-pink-400 text-black font-semibold gap-2 text-lg py-6 shadow-2xl shadow-pink-500/50"
              onClick={() => window.open('https://t.me/your_telegram_bot', '_blank')}
            >
              <Send className="w-5 h-5" />
              Claim My Bonus Now
            </Button>
          </CardContent>
        </Card>
      </motion.div>

      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-r from-yellow-400/10 to-pink-500/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-r from-pink-500/10 to-yellow-400/10 rounded-full blur-3xl animate-pulse" />
    </div>
  );
}