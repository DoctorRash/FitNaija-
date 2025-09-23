"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, TrendingUp, Utensils, Target, Heart, Gamepad2 } from "lucide-react"

const features = [
  {
    icon: Heart,
    title: "Personalized Health Tracking",
    description: "Log blood pressure, heart rate, and weight. Get instant feedback and safe lifestyle suggestions.",
    color: "text-red-500",
  },
  {
    icon: Utensils,
    title: "Naija Food & Lifestyle Database",
    description: "Track meals with swallow, rice, suya, soups. Nutrition tips explained in relatable, simple terms.",
    color: "text-orange-500",
  },
  {
    icon: Gamepad2,
    title: "Gamified Learning (Duolingo-style)",
    description:
      "Small daily lessons on fitness, stress management, and diet. Pidgin & English friendly, so no one is left out.",
    color: "text-green-500",
  },
  {
    icon: Users,
    title: "Community Hub",
    description: "Compare your progress with others (leaderboards). Share wins and encourage each other.",
    color: "text-blue-500",
  },
  {
    icon: TrendingUp,
    title: "Progress Dashboard",
    description: "Visual graphs of your health journey. Weekly insights and improvement charts.",
    color: "text-purple-500",
  },
  {
    icon: Target,
    title: "Goal Setting & Motivation",
    description: "Set weight, muscle, or endurance goals. AI reminders & encouragement. Streak rewards & badges.",
    color: "text-yellow-500",
  },
]

export function FeaturesSection() {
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
            Key <span className="gradient-text">Features</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Here's what makes FitNaija+ stand out from foreign health apps
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{
                scale: 1.05,
                y: -5,
                transition: { duration: 0.2 },
              }}
            >
              <Card className="h-full hover:shadow-lg transition-all duration-300 border-l-4 border-l-primary group">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <motion.div
                      whileHover={{
                        rotate: 360,
                        scale: 1.2,
                      }}
                      transition={{ duration: 0.5 }}
                    >
                      <feature.icon className={`h-8 w-8 ${feature.color} group-hover:animate-pulse`} />
                    </motion.div>
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
