"use client"

import { motion } from "framer-motion"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Jesus Bellido",
    role: "Director",
    company: "UTEC",
    content:
      "DataAgent has completely transformed how I analyze customer data. What used to take days now takes minutes, and the insights are far more valuable.",
    stars: 5,
  },
  {
    name: "Mateo de Gregorio",
    role: "Product Manager",
    company: "GrowthBrand",
    content:
      "The visualization tools are incredible. I can finally make sense of our campaign data without needing to be a data scientist.",
    stars: 5,
  },
  {
    name: "Emily Rodriguez",
    role: "Product Manager",
    company: "InnovateSoft",
    content:
      "We've discovered patterns in user behavior that we never would have found without DataAgent. It's been a game-changer for our product roadmap.",
    stars: 4,
  },
]

export default function Testimonials() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">What Our Users Say</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Discover how DataAgent is helping professionals across industries unlock the power of their data.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-zinc-900/50 backdrop-blur-sm p-6 rounded-lg border border-zinc-800"
            >
              <div className="flex mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${i < testimonial.stars ? "text-yellow-500 fill-yellow-500" : "text-gray-600"}`}
                  />
                ))}
              </div>
              <p className="text-gray-300 mb-6">"{testimonial.content}"</p>
              <div>
                <p className="font-semibold text-white">{testimonial.name}</p>
                <p className="text-gray-400 text-sm">
                  {testimonial.role}, {testimonial.company}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

