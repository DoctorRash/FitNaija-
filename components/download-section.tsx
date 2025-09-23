"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Download, Smartphone, HelpCircle } from "lucide-react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export function DownloadSection() {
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
            Download <span className="gradient-text">FitNaija+</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Start your Naija health journey today. Choose your preferred download option.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card className="h-full text-center p-8 border-2 border-accent">
              <CardContent className="space-y-6">
                <div className="bg-accent/10 rounded-full w-20 h-20 flex items-center justify-center mx-auto">
                  <Smartphone className="h-10 w-10 text-accent" />
                </div>
                <h3 className="text-2xl font-bold">Web App</h3>
                <p className="text-muted-foreground">
                  Access FitNaija+ directly in your browser. No installation required, works on all devices.
                </p>
                <Button
                  size="lg"
                  className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold animate-pulse-glow"
                  asChild
                >
                  <a href="https://fitnaija-7075b.web.app/" target="_blank" rel="noopener noreferrer">
                    <Smartphone className="mr-2 h-5 w-5" />
                    Launch Web App
                  </a>
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card className="h-full text-center p-8 border-2 border-primary">
              <CardContent className="space-y-6">
                <div className="bg-primary/10 rounded-full w-20 h-20 flex items-center justify-center mx-auto">
                  <Download className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-2xl font-bold">Android APK</h3>
                <p className="text-muted-foreground">
                  Download the native Android app for the full FitNaija+ experience with offline features.
                </p>
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground font-semibold bg-transparent"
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
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* FAQ Section */}
        <motion.div
          className="max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center justify-center space-x-2 mb-8">
            <HelpCircle className="h-6 w-6 text-primary" />
            <h3 className="text-2xl font-bold">Installation Guide (APK)</h3>
          </div>

          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger>How do I install the APK file?</AccordionTrigger>
              <AccordionContent className="text-left space-y-2">
                <ol className="list-decimal list-inside space-y-2">
                  <li>Click the APK download button above</li>
                  <li>Open your phone's Downloads folder</li>
                  <li>Tap the APK file</li>
                  <li>If you see "Install blocked", go to: Settings → Security → Allow Unknown Sources</li>
                  <li>Tap Install and wait a few seconds</li>
                  <li>Open the app and start your Naija health journey!</li>
                </ol>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>Is it safe to install APK files?</AccordionTrigger>
              <AccordionContent>
                Yes, when downloaded from official FitNaija+ links. Always ensure you're downloading from our official
                sources to stay secure. Never download APK files from unknown websites.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger>Which version should I choose?</AccordionTrigger>
              <AccordionContent>
                The Web App works on all devices and doesn't require installation. The APK is specifically for Android
                devices and offers offline features and better performance. Choose based on your preference and device.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </motion.div>
      </div>
    </section>
  )
}
