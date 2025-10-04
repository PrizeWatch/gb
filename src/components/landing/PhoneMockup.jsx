
import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Star, TrendingUp, Gift } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function PhoneMockup({ currentVideo, balance }) {
  return (
    <div className="relative flex justify-center">
      {/* Bright Foggy Background */}
      <div className="absolute inset-0 z-0">
        {/* Main bright glow */}
        <motion.div
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{ 
            duration: 4, 
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-rose-700/30 to-red-800/30 rounded-full blur-3xl"
        />
        
        {/* Secondary glow layers */}
        <motion.div
          animate={{ 
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{ 
            duration: 5, 
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-r from-red-700/20 to-rose-700/20 rounded-full blur-3xl"
        />
        
        {/* Outer glow */}
        <motion.div
          animate={{ 
            rotate: [0, 360],
            scale: [1, 1.1, 1]
          }}
          transition={{ 
            duration: 20, 
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-rose-800/20 to-red-800/20 rounded-full blur-3xl"
        />
      </div>

      {/* Phone mockup container */}
      <div className="relative z-10">
        {/* Phone Frame with enhanced glow */}
        <div className="relative w-80 h-[600px] bg-gray-900 rounded-[3rem] p-2 shadow-2xl shadow-rose-600/20 border border-rose-800/20">
          {/* Screen */}
          <div className="w-full h-full bg-black rounded-[2.5rem] overflow-hidden relative border border-gray-700">
            {/* Video Content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentVideo.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8 }}
                className="absolute inset-0"
              >
                {/* Video Thumbnail - Full Screen */}
                <div className="relative w-full h-full">
                  <img 
                    src={currentVideo.image} 
                    alt="Video content"
                    className="w-full h-full object-cover"
                  />

                  {/* Balance Overlay - Bottom Center */}
                  <motion.div
                    key={balance}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.4 }}
                    className="absolute bottom-6 left-1/2 transform -translate-x-1/2"
                  >
                    <div className="bg-gradient-to-r from-rose-600 to-red-700 rounded-xl px-4 py-3 shadow-lg shadow-red-600/40">
                      <div className="flex items-center gap-2">
                        <span className="text-white font-medium text-lg">Votre Solde:</span>
                        <span className="text-white font-bold text-xl">
                          {balance}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Home Indicator */}
            <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-rose-800/30 rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
}
