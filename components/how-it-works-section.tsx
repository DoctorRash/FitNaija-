"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Download, User, Calendar, TrendingUp } from "lucide-react"

const steps = [
  {
    icon: Download,
    title: "Download the App",
    description: "Get started free on Android & iOS",
    step: "01",
  },
  {
    icon: User,
    title: "Create Your Profile",
    description: "Enter your fitness goals",
    step: "02",
  },
  {
    icon: Calendar,
    title: "Follow a Plan",
    description: "Choose from tailored workouts & diets",
    step: "03",
  },
  {
    icon: TrendingUp,
    title: "Track & Improve",
    description: "Watch your progress in real-time",
    step: "04",
  },
]

export function HowItWorksSection() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center space-y-8 mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-balance">
            How It <span className="gradient-text">Works</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Get started with FitNaija+ in just four simple steps
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{
                scale: 1.05,
                y: -10,
                rotateY: 5,
                transition: { duration: 0.3 },
              }}
            >
              <Card className="relative h-full text-center p-6 hover:shadow-xl transition-all duration-300 group">
                <CardContent className="space-y-4">
                  <div className="relative">
                    <motion.div
                      className="absolute -top-4 -right-4 bg-primary text-primary-foreground rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold"
                      whileHover={{
                        scale: 1.2,
                        rotate: 360,
                        boxShadow: "0 0 20px rgba(0, 135, 81, 0.5)",
                      }}
                      transition={{ duration: 0.5 }}
                    >
                      {step.step}
                    </motion.div>
                    <motion.div
                      className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto group-hover:bg-primary/20 transition-colors duration-300"
                      animate={{
                        y: [0, -5, 0],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Number.POSITIVE_INFINITY,
                        ease: "easeInOut",
                        delay: index * 0.2,
                      }}
                    >
                      <motion.div
                        whileHover={{
                          rotate: 360,
                          scale: 1.3,
                        }}
                        transition={{ duration: 0.5 }}
                      >
                        <step.icon className="h-8 w-8 text-primary group-hover:animate-pulse" />
                      </motion.div>
                    </motion.div>
                  </div>
                  <motion.h3
                    className="font-semibold text-lg"
                    whileHover={{ color: "var(--primary)" }}
                    transition={{ duration: 0.2 }}
                  >
                    {step.title}
                  </motion.h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
