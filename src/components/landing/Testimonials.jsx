import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Antoine M.",
      location: "Étudiant à Paris",
      review: "Je ne pensais pas que regarder des vidéos pouvait rapporter de l'argent. SmartViews m'aide vraiment à économiser pour mes sorties !",
      avatar: "AM",
      rating: 5
    },
    {
      name: "Camille L.",
      location: "Photographe à Lyon", 
      review: "SmartViews me permet de gagner pendant mon temps libre. Quelques minutes de vidéos et j'économise pour mon nouvel objectif !",
      avatar: "CL",
      rating: 5
    },
    {
      name: "Léa D.",
      location: "Blogueuse à Nice",
      review: "Avant je scrollais juste les réseaux sociaux, maintenant je regarde des vidéos et je gagne des bonus. Ça m'aide à investir dans mon équipement !",
      avatar: "LD", 
      rating: 5
    }
  ];

  return (
    <section className="py-20 px-6 bg-stone-950">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-6 mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-100">
            Ce Que Disent Nos
            <span className="bg-gradient-to-r from-rose-500 via-red-500 to-rose-600 bg-clip-text text-transparent">
              {" "}Utilisateurs Français
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Des témoignages authentiques de personnes qui ont transformé leur quotidien grâce à SmartViews.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="relative"
            >
              <Card className="bg-gradient-to-br from-gray-900/80 to-gray-800/80 border border-rose-800/50 p-8 hover:border-rose-600 hover:shadow-2xl hover:shadow-rose-900/40 transition-all duration-500 backdrop-blur-sm">
                <CardContent className="p-0 space-y-6">
                  {/* Quote Icon */}
                  <div className="absolute -top-4 -left-4 w-8 h-8 bg-gradient-to-r from-rose-600 to-red-700 rounded-full flex items-center justify-center shadow-lg">
                    <Quote className="w-4 h-4 text-white" />
                  </div>

                  {/* Stars */}
                  <div className="flex items-center gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>

                  {/* Review Text */}
                  <p className="text-gray-300 text-lg leading-relaxed italic">
                    "{testimonial.review}"
                  </p>

                  {/* User Info */}
                  <div className="flex items-center gap-4 pt-4">
                    {/* Avatar */}
                    <div className="w-14 h-14 rounded-full bg-gradient-to-r from-rose-600 to-red-700 flex items-center justify-center text-white font-bold text-lg shadow-lg">
                      {testimonial.avatar}
                    </div>
                    
                    {/* Name and Location */}
                    <div>
                      <p className="font-bold text-gray-100 text-lg">{testimonial.name}</p>
                      <p className="text-rose-400 text-sm font-medium">{testimonial.location}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}