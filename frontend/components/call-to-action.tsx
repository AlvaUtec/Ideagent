"use client"

import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import Link from "next/link"

export default function CallToAction() {
  return (
    <section className="py-20 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto bg-gradient-to-r from-blue-600/20 to-purple-600/20 p-8 md:p-12 rounded-2xl border border-blue-500/20 backdrop-blur-sm"
      >
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Ready to Transform Your Data?</h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Join thousands of data professionals who are unlocking insights and making better decisions with DataAgent.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/get-started">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8">
                Get Started for Free
              </Button>
            </Link>
            <Link href="/pricing">
              <Button size="lg" variant="outline" className="text-white border-blue-500 hover:bg-blue-500/20">
                View Pricing
              </Button>
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

