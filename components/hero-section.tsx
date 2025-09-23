"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Download, Smartphone } from "lucide-react"
import { motion } from "framer-motion"
import Image from "next/image"

export function HeroSection() {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-background via-background to-muted overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <motion.div
          className="absolute top-20 left-20 w-32 h-32 rounded-full bg-primary"
          animate={{
            y: [0, -20, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 8,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute top-40 right-32 w-24 h-24 rounded-full bg-accent"
          animate={{
            y: [0, 30, 0],
            x: [0, -15, 0],
          }}
          transition={{
            duration: 6,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 1,
          }}
        />
        <motion.div
          className="absolute bottom-32 left-1/4 w-40 h-40 rounded-full bg-primary"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, -180, -360],
          }}
          transition={{
            duration: 10,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 2,
          }}
        />
      </div>

      <div className="container mx-auto px-4 pt-20 pb-16 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          {/* Left Content */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="flex items-center space-x-3"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/icon%2Btext-4bIbSfp7ur5R970Z6V6SHN0g4AU6W1.png"
                alt="FitNaija+ Logo"
                width={200}
                height={60}
                className="h-12 w-auto"
              />
            </motion.div>

            <motion.div
              className="space-y-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <motion.h1
                className="text-5xl lg:text-7xl font-bold text-balance leading-tight"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.6 }}
              >
                Your Health.{" "}
                <motion.span
                  className="gradient-text"
                  initial={{ backgroundPosition: "0% 50%" }}
                  animate={{ backgroundPosition: "100% 50%" }}
                  transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, repeatType: "reverse" }}
                >
                  Your Naija Way.
                </motion.span>
              </motion.h1>

              <motion.p
                className="text-xl lg:text-2xl text-muted-foreground font-medium"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
              >
                Since Apple Fitness no fit Naija, FitNaija+ dey here.
              </motion.p>

              <motion.p
                className="text-lg text-muted-foreground max-w-xl"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 1 }}
              >
                Think of Duolingo — but instead of learning French, you dey learn how to manage your health, step by
                step, Naija style.
              </motion.p>
            </motion.div>

            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.2 }}
            >
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  size="lg"
                  className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8 py-6 text-lg animate-pulse-glow"
                  asChild
                >
                  <a href="https://fitnaija-7075b.web.app/" target="_blank" rel="noopener noreferrer">
                    <Smartphone className="mr-2 h-5 w-5" />
                    Download Web App
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </a>
                </Button>
              </motion.div>

              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-6 text-lg bg-transparent"
                  asChild
                >
                  <a
                    href="https://drive.google.com/uc?id=1dX-XNXhBpJirpsKUR-HcOnMw6VKbKtNb&export=download"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Download className="mr-2 h-5 w-5" />
                    Download APK
                  </a>
                </Button>
              </motion.div>
            </motion.div>

            <motion.p
              className="text-sm text-muted-foreground max-w-lg"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1.4 }}
            >
              <strong>APK Disclaimer:</strong> To install APK, go to Settings → Security → Enable Unknown Sources. Only
              download from official FitNaija+ links to stay secure.
            </motion.p>
          </motion.div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative max-w-md mx-auto">
              {/* Main Phone with floating animation */}
              <motion.div
                className="relative z-20"
                animate={{
                  y: [0, -10, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
              >
                <motion.div whileHover={{ scale: 1.05, rotateY: 5 }} transition={{ duration: 0.3 }}>
                  <Image
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Home%20%26%20Smart%20Fitness%20Metrics-0043z0IGx4wRrSEr4oiUl6SwKXkmoE.png"
                    alt="FitNaija+ Home Dashboard"
                    width={300}
                    height={600}
                    className="rounded-3xl shadow-2xl"
                  />
                </motion.div>
              </motion.div>

              {/* Background Phones with enhanced animations */}
              <motion.div
                className="absolute -right-8 top-16 z-10 opacity-70 transform rotate-12"
                animate={{
                  y: [0, 15, 0],
                  rotate: [12, 18, 12],
                }}
                transition={{
                  duration: 5,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                  delay: 1,
                }}
                whileHover={{ scale: 1.1, rotate: 20 }}
              >
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Diet%20%26%20Nutrition%20Management-HNLDD17XMqqqlmrG8NpSGUsnxyJ2R0.png"
                  alt="FitNaija+ Nutrition"
                  width={250}
                  height={500}
                  className="rounded-3xl shadow-xl"
                />
              </motion.div>

              <motion.div
                className="absolute -left-8 top-32 z-10 opacity-50 transform -rotate-12"
                animate={{
                  y: [0, -15, 0],
                  rotate: [-12, -18, -12],
                }}
                transition={{
                  duration: 6,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                  delay: 2,
                }}
                whileHover={{ scale: 1.1, rotate: -20 }}
              >
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Virtual%20Fitness%20AI%20Chatbot-ofobwsUC7SGPyAiKdeg2iu8WnaUo7w.png"
                  alt="FitNaija+ AI Coach"
                  width={220}
                  height={450}
                  className="rounded-3xl shadow-xl"
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
