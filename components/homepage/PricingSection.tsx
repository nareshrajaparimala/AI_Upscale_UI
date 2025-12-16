"use client"

import { Badge } from "@/components/ui/badge"
import ModernPricing from "@/components/homepage/modern-pricing"
import { motion } from "motion/react"
import { useInView } from "motion/react"
import { useRef } from "react"
import { DollarSign, Zap, Star } from "lucide-react"

const benefits = [
  {
    icon: DollarSign,
    title: "Save Money",
    description: "Professional services cost $100-500+"
  },
  {
    icon: Zap,
    title: "Save Time",
    description: "Get results in seconds, not days"
  },
  {
    icon: Star,
    title: "Premium Quality",
    description: "4K resolution with AI enhancement"
  }
]

export default function PricingSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} id="pricing" className="border-t py-16 sm:py-20 md:py-32 bg-gradient-to-br from-muted/20 via-background to-muted/10 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      
      <div className="container relative z-10 mobile-padding">
        <motion.div 
          className="flex flex-col items-center justify-center gap-4 sm:gap-6 text-center mb-12 sm:mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          <Badge 
            variant="outline" 
            className="mb-2 px-4 py-2 text-xs sm:text-sm font-semibold bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20 text-primary"
          >
            <DollarSign className="w-3 h-3 mr-2" />
            Affordable Pricing
          </Badge>
          <h2 className="mobile-heading font-bold tracking-tight bg-gradient-to-br from-foreground to-muted-foreground bg-clip-text text-transparent">
            Professional-grade enhancement for{" "}
            <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
              a fraction
            </span>{" "}
            of the cost
          </h2>
          <p className="max-w-2xl mobile-text text-muted-foreground leading-relaxed">
            Professional photo enhancement services charge $50-200+ per image. 
            Our AI delivers stunning 4K results for much less, with instant delivery.
          </p>
        </motion.div>
        
        {/* Benefits */}
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-12 sm:mb-16 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <motion.div
                key={index}
                className="glass-card text-center p-4 sm:p-6"
                whileHover={{ scale: 1.05, y: -5 }}
                transition={{ duration: 0.2 }}
              >
                <Icon className="w-8 h-8 mx-auto mb-3 text-primary" />
                <h3 className="font-semibold text-foreground mb-2">{benefit.title}</h3>
                <p className="text-sm text-muted-foreground">{benefit.description}</p>
              </motion.div>
            )
          })}
        </motion.div>
        
        {/* Pricing component */}
        <motion.div 
          className="mt-8 sm:mt-12"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <ModernPricing />
        </motion.div>
      </div>
    </section>
  )
}