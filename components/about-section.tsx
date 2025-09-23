"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Heart, Users, Globe } from "lucide-react"

export function AboutSection() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          className="max-w-4xl mx-auto text-center space-y-8"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.h2
            className="text-4xl lg:text-5xl font-bold text-balance"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            About <span className="gradient-text-animated">FitNaija+</span>
          </motion.h2>

          <motion.p
            className="text-xl text-muted-foreground leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            FitNaija+ is more than just a health app — it's a response to the everyday struggles Nigerians face in
            trying to live healthier lives.
          </motion.p>

          <div className="grid md:grid-cols-2 gap-8 mt-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              viewport={{ once: true }}
              whileHover={{
                scale: 1.02,
                y: -5,
                transition: { duration: 0.2 },
              }}
            >
              <Card className="border-l-4 border-l-primary h-full hover:shadow-lg transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <motion.div whileHover={{ rotate: 360, scale: 1.2 }} transition={{ duration: 0.5 }}>
                      <Globe className="h-8 w-8 text-primary mt-1" />
                    </motion.div>
                    <div className="space-y-2">
                      <h3 className="font-semibold text-lg">The Problem</h3>
                      <p className="text-muted-foreground">
                        Foreign apps like Apple Fitness, Samsung Health, or MyFitnessPal don't fully understand us. They
                        don't recognize "eba," "amala," or our daily stress factors.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              viewport={{ once: true }}
              whileHover={{
                scale: 1.02,
                y: -5,
                transition: { duration: 0.2 },
              }}
            >
              <Card className="border-l-4 border-l-accent h-full hover:shadow-lg transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <motion.div whileHover={{ rotate: 360, scale: 1.2 }} transition={{ duration: 0.5 }}>
                      <Heart className="h-8 w-8 text-accent mt-1" />
                    </motion.div>
                    <div className="space-y-2">
                      <h3 className="font-semibold text-lg">Our Solution</h3>
                      <p className="text-muted-foreground">
                        A health companion built from the ground up, designed 100% with Nigerians in mind, based on real
                        user research across Nigeria.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          <motion.div
            className="bg-primary/10 rounded-2xl p-8 mt-12"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 1 }}
            viewport={{ once: true }}
            whileHover={{
              scale: 1.02,
              transition: { duration: 0.2 },
            }}
          >
            <motion.div
              className="flex items-center justify-center space-x-2 mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 1.2 }}
              viewport={{ once: true }}
            >
              <motion.div whileHover={{ rotate: 360 }} transition={{ duration: 0.5 }}>
                <Users className="h-6 w-6 text-primary" />
              </motion.div>
              <span className="font-semibold text-primary">Cultural Shift for Health</span>
            </motion.div>
            <motion.p
              className="text-lg text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 1.4 }}
              viewport={{ once: true }}
            >
              <strong>So we asked ourselves:</strong> What if we built a health companion from the ground up, designed
              100% with Nigerians in mind? FitNaija+ was born out of real user research in Ogun State and across
              Nigeria, where young people, workers, and elders shared their challenges.
            </motion.p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
