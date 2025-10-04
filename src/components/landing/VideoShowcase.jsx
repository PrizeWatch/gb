import React from "react";
import { motion } from "framer-motion";
import { ClipboardSignature, Clapperboard, Trophy } from "lucide-react";

export default function VideoShowcase() {
  const steps = [
    {
      icon: ClipboardSignature,
      title: "Inscription Instantanée",
      description: "Rejoignez notre bot Telegram. Aucun formulaire complexe - commencez en quelques secondes."
    },
    {
      icon: Clapperboard,
      title: "Regardez et Gagnez",
      description: "Visionnez les vidéos populaires que nous envoyons. Votre opinion et vos réactions sont rémunérées."
    },
    {
      icon: Trophy,
      title: "Recevez Vos Gains",
      description: "Gagnez à chaque visionnage. Retirez vos gains quand vous le souhaitez, sans restrictions."
    }
  ];

  return (
    <section className="py-20 px-6 bg-gray-900 border-t border-rose-800/50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-6 mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-100">
            Votre Chemin Vers les Gains
            <span className="bg-gradient-to-r from-rose-500 via-red-500 to-rose-600 bg-clip-text text-transparent">
              {" "}en 3 Étapes
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Simple, rapide et incroyablement rentable. Suivez ces étapes :
          </p>
        </motion.div>

        {/* Steps Section */}
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-r from-rose-600 to-red-700 p-5 shadow-2xl shadow-rose-600/20">
                <step.icon className="w-full h-full text-white" />
              </div>
              <div className="bg-gradient-to-r from-rose-500 to-red-500 bg-clip-text text-transparent text-2xl font-bold mb-2">
                {index + 1}
              </div>
              <h3 className="text-xl font-bold text-gray-100 mb-3">{step.title}</h3>
              <p className="text-gray-400">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}