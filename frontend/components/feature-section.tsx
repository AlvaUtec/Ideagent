"use client"

import { motion } from "framer-motion"
import { BarChart3, MessageSquare, Zap, Database } from "lucide-react"

const features = [
  {
    icon: <Database className="h-10 w-10 text-blue-500" />,
    title: "Data Processing",
    description: "Upload and process CSV files of any size. Our platform handles complex data structures with ease.",
  },
  {
    icon: <BarChart3 className="h-10 w-10 text-blue-500" />,
    title: "Instant Visualizations",
    description:
      "Transform your data into beautiful, interactive visualizations that reveal hidden patterns and trends.",
  },
  {
    icon: <MessageSquare className="h-10 w-10 text-blue-500" />,
    title: "AI-Powered Chat",
    description:
      "Ask questions about your data in plain English and get instant, accurate answers from our AI assistant.",
  },
  {
    icon: <Zap className="h-10 w-10 text-blue-500" />,
    title: "Automated Insights",
    description: "Receive intelligent recommendations and discover correlations you might have missed.",
  },
]

export default function FeatureSection() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Powerful Features</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            DataAgent combines powerful data processing with intuitive AI to help you make sense of your information.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-zinc-900/50 backdrop-blur-sm p-6 rounded-lg border border-zinc-800 hover:border-blue-500/50 transition-colors"
            >
              <div className="mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-gray-400">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

