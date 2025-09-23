"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Rocket, Database, Watch, Gift, Users } from "lucide-react"

const phases = [
  {
    phase: "Phase 1",
    status: "MVP",
    icon: Database,
    title: "Foundation",
    description: "Health logging, Naija food DB, gamified wellness lessons.",
    color: "bg-primary",
  },
  {
    phase: "Phase 2",
    status: "In Progress",
    icon: Watch,
    title: "Wearables Integration",
    description: "Integration with low-cost BP monitors and wearables.",
    color: "bg-accent",
  },
  {
    phase: "Phase 3",
    status: "Coming Soon",
    icon: Gift,
    title: "Rewards System",
    description: "Steps-for-Rewards system (airtime, vouchers, etc.).",
    color: "bg-muted",
  },
  {
    phase: "Phase 4",
    status: "Future",
    icon: Users,
    title: "Community & Experts",
    description: "Community health challenges and verified medical expert support.",
    color: "bg-muted",
  },
]

export function RoadmapSection() {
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
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Rocket className="h-8 w-8 text-primary" />
            <h2 className="text-4xl lg:text-5xl font-bold text-balance">
              🔮 <span className="gradient-text">Roadmap</span>
            </h2>
          </div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            FitNaija+ is still growing. Here's what's next on our journey to transform Nigerian health.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {phases.map((phase, index) => (
            <motion.div
              key={phase.phase}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full relative overflow-hidden">
                <div className={`absolute top-0 left-0 right-0 h-1 ${phase.color}`}></div>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{phase.phase}</CardTitle>
                    <Badge variant={phase.status === "MVP" ? "default" : "secondary"}>{phase.status}</Badge>
                  </div>
                  <div className="flex items-center space-x-3">
                    <phase.icon className="h-8 w-8 text-primary" />
                    <h3 className="font-semibold text-xl">{phase.title}</h3>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">{phase.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <Card className="bg-primary/10 border-primary/20">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-4">Transparency is Key</h3>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                We believe in building in the open. Follow our progress and be part of the journey as we create the
                health app Nigeria deserves.
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}
