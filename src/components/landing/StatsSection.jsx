
import React from "react";
import { motion } from "framer-motion";
import { Eye, Smartphone, Gift, Award } from "lucide-react";

export default function StatsSection() {
  const stats = [
    {
      icon: Eye,
      value: "2.8M+",
      label: "Vidéos Regardées",
      color: "from-rose-600 to-red-700"
    },
    {
      icon: Smartphone,
      value: "65K+",
      label: "Utilisateurs Français",
      color: "from-red-600 to-rose-700"
    },
    {
      icon: Gift,
      value: "15M+",
      label: "Points Gagnés",
      color: "from-rose-600 to-red-700"
    },
    {
      icon: Award,
      value: "97%",
      label: "Satisfaction Client",
      color: "from-red-600 to-rose-700"
    }
  ];

  return (
    <section className="py-20 px-6 bg-stone-950 relative overflow-hidden border-y border-rose-800/50">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center"
            >
              <div className={`w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-r ${stat.color} p-5 shadow-2xl shadow-rose-600/20 flex items-center justify-center`}>
                <stat.icon className="w-full h-full text-white" />
              </div>
              <div className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-rose-400 to-red-400 bg-clip-text text-transparent mb-2">
                {stat.value}
              </div>
              <div className="text-lg text-gray-400">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Background Animation with Neon Effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 360, 0]
          }}
          transition={{ 
            duration: 20, 
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -top-40 -right-40 w-96 h-96 bg-rose-800/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ 
            scale: [1.2, 1, 1.2],
            rotate: [360, 0, 360]
          }}
          transition={{ 
            duration: 25, 
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -bottom-40 -left-40 w-96 h-96 bg-red-900/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ 
            scale: [1, 1.5, 1],
            opacity: [0.1, 0.2, 0.1]
          }}
          transition={{ 
            duration: 15, 
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-rose-900/10 to-red-900/10 rounded-full blur-3xl"
        />
      </div>
    </section>
  );
}
