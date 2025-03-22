"use client"

import { motion } from "framer-motion"
import { Upload, Bot, LineChart, Lightbulb } from "lucide-react"

const steps = [
  {
    icon: <Upload className="h-12 w-12 text-blue-500" />,
    title: "Upload Your Data",
    description: "Simply drag and drop your CSV files onto our platform. We handle the rest.",
  },
  {
    icon: <Bot className="h-12 w-12 text-blue-500" />,
    title: "AI Processing",
    description: "Our AI understands the data, comprehends the columns and gets the context of the data behavior.",
  },
  {
    icon: <LineChart className="h-12 w-12 text-blue-500" />,
    title: "Visualize Results",
    description: "See your data transformed into interactive charts and graphs that tell the story behind the numbers.",
  },
  {
    icon: <Lightbulb className="h-12 w-12 text-blue-500" />,
    title: "Get Actionable Insights",
    description: "Receive recommendations and discover opportunities hidden in your data.",
  },
]

export default function HowItWorks() {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-black/0 to-blue-950/20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">How It Works</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            DataAgent makes it easy to extract value from your data in just a few simple steps.
          </p>
        </div>

        <div className="relative">
          {/* Connecting line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-blue-500/20 hidden md:block" />

          <div className="space-y-12 relative">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className={`md:flex items-center ${index % 2 === 0 ? "" : "flex-row-reverse"}`}>
                  <div className="md:w-1/2 p-6">
                    <div className="bg-zinc-900/50 backdrop-blur-sm p-6 rounded-lg border border-zinc-800 hover:border-blue-500/50 transition-colors">
                      <div className="flex items-center mb-4">
                        <div className="mr-4 p-3 bg-blue-500/10 rounded-full">{step.icon}</div>
                        <h3 className="text-xl font-semibold text-white">{step.title}</h3>
                      </div>
                      <p className="text-gray-400">{step.description}</p>
                    </div>
                  </div>
                  <div className="hidden md:block md:w-1/2 relative">
                    <div className="absolute top-1/2 left-1/2 transform -translate-y-1/2 -translate-x-1/2">
                      <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center">
                        <span className="text-white font-bold">{index + 1}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

