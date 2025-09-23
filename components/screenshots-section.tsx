"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"

const screenshots = [
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Home%20%26%20Smart%20Fitness%20Metrics-0043z0IGx4wRrSEr4oiUl6SwKXkmoE.png",
    title: "Smart Dashboard",
    description: "All your fitness insights in one place with daily activity overview and progress tracking",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Diet%20%26%20Nutrition%20Management-HNLDD17XMqqqlmrG8NpSGUsnxyJ2R0.png",
    title: "Nutrition Tracker",
    description: "Nigerian food database with rice, beans, amala, and tailored meal plans",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Virtual%20Fitness%20AI%20Chatbot-ofobwsUC7SGPyAiKdeg2iu8WnaUo7w.png",
    title: "AI Health Coach",
    description: "Chat with our African Intelligence coach in English or Nigerian Pidgin",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Comprehensive%20Fitness%20Assessment-FGrMuApib4PinwY0Xl5bcWukn5NpP8.png",
    title: "Fitness Assessment",
    description: "Comprehensive health evaluation tailored for Nigerian users",
  },
]

export function ScreenshotsSection() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center space-y-8 mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-balance">
            Screenshots & <span className="gradient-text">Preview</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            See FitNaija+ in action with our intuitive, culturally-aware interface
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {screenshots.map((screenshot, index) => (
            <motion.div
              key={screenshot.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{
                scale: 1.05,
                rotateY: 5,
                z: 50,
                transition: { duration: 0.3 },
              }}
            >
              <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 group">
                <motion.div
                  className="aspect-[9/16] relative overflow-hidden"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                >
                  <Image
                    src={screenshot.src || "/placeholder.svg"}
                    alt={screenshot.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <motion.div
                    className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                  />
                </motion.div>
                <CardContent className="p-6">
                  <motion.h3
                    className="font-semibold text-lg mb-2"
                    whileHover={{ color: "var(--primary)" }}
                    transition={{ duration: 0.2 }}
                  >
                    {screenshot.title}
                  </motion.h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{screenshot.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
