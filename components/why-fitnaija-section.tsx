"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { X, Check, Wifi, DollarSign, Users, Heart } from "lucide-react"

export function WhyFitNaijaSection() {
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
            Why <span className="gradient-text">FitNaija+</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Apple Fitness no fit Naija. FitNaija+ is different.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Problems with Foreign Apps */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card className="border-destructive/20">
              <CardContent className="p-8">
                <div className="flex items-center space-x-3 mb-6">
                  <X className="h-8 w-8 text-destructive" />
                  <h3 className="text-2xl font-bold">Apple Fitness & Others</h3>
                </div>
                <ul className="space-y-4">
                  <li className="flex items-start space-x-3">
                    <X className="h-5 w-5 text-destructive mt-1 flex-shrink-0" />
                    <span>Data heavy, expensive, not built for our context</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <X className="h-5 w-5 text-destructive mt-1 flex-shrink-0" />
                    <span>Don't recognize Nigerian foods like eba, amala</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <X className="h-5 w-5 text-destructive mt-1 flex-shrink-0" />
                    <span>Gyms are expensive or intimidating for many</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <X className="h-5 w-5 text-destructive mt-1 flex-shrink-0" />
                    <span>Motivation quickly fades without relatable content</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </motion.div>

          {/* FitNaija+ Solutions */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card className="border-primary/20">
              <CardContent className="p-8">
                <div className="flex items-center space-x-3 mb-6">
                  <Check className="h-8 w-8 text-primary" />
                  <h3 className="text-2xl font-bold">FitNaija+ Solution</h3>
                </div>
                <ul className="space-y-4">
                  <li className="flex items-start space-x-3">
                    <Wifi className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                    <span>Offline-first for low data usage</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <DollarSign className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                    <span>Works with affordable wearables</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <Users className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                    <span>Hyper-local content for Nigerian diets and routines</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <Heart className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                    <span>Simple design for everyone, from students to elders</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* National Problem Statement */}
        <motion.div
          className="mt-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <Card className="bg-primary text-primary-foreground">
            <CardContent className="p-8 text-center">
              <h3 className="text-2xl font-bold mb-4">We are solving a national problem</h3>
              <p className="text-lg leading-relaxed max-w-4xl mx-auto">
                Hypertension is silently killing Nigerians — especially young professionals and low-income earners. By
                localizing wellness, FitNaija+ offers an accessible lifeline to our people.
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}
