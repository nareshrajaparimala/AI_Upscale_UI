"use client"

import { Zap, Sparkles, Shield, Star, Image as ImageIcon, Download, Palette, Clock } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { motion } from "motion/react"
import { useInView } from "motion/react"
import { useRef } from "react"

const features = [
  {
    title: "AI-Powered Enhancement",
    description: "Advanced machine learning algorithms analyze and enhance every pixel for stunning results",
    icon: Sparkles,
    color: "from-primary to-accent",
    delay: 0.1
  },
  {
    title: "4K Ultra Resolution",
    description: "Upscale images up to 4x their original size while maintaining crystal-clear quality",
    icon: ImageIcon,
    color: "from-accent to-secondary",
    delay: 0.2
  },
  {
    title: "Lightning Fast",
    description: "Process your images in under 30 seconds with our optimized AI infrastructure",
    icon: Zap,
    color: "from-secondary to-primary",
    delay: 0.3
  },
  {
    title: "Multiple Formats",
    description: "Support for PNG, JPG, WebP, and more. Download in your preferred format",
    icon: Palette,
    color: "from-primary to-secondary",
    delay: 0.4
  },
  {
    title: "Instant Download",
    description: "Get your enhanced images immediately after processing with one-click download",
    icon: Download,
    color: "from-accent to-primary",
    delay: 0.5
  },
  {
    title: "Secure & Private",
    description: "Your images are processed securely and automatically deleted after 24 hours",
    icon: Shield,
    color: "from-secondary to-accent",
    delay: 0.6
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
}

export default function FeaturesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="py-16 sm:py-20 md:py-32 bg-gradient-to-br from-background via-muted/20 to-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      
      <div className="container relative z-10 mobile-padding">
        <motion.div 
          className="text-center mb-12 sm:mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          <Badge 
            variant="outline" 
            className="mb-4 sm:mb-6 px-4 py-2 text-xs sm:text-sm font-semibold bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20 text-primary"
          >
            <Star className="w-3 h-3 mr-2" />
            Powerful Features
          </Badge>
          <h2 className="mobile-heading font-bold tracking-tight mb-4 sm:mb-6 bg-gradient-to-br from-foreground to-muted-foreground bg-clip-text text-transparent">
            Everything You Need for
            <br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
              Perfect Image Enhancement
            </span>
          </h2>
          <p className="mobile-text text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Our AI-powered platform combines cutting-edge technology with user-friendly design 
            to deliver professional-quality results every time.
          </p>
        </motion.div>
        
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="feature-card group cursor-pointer"
                whileHover={{ 
                  y: -8, 
                  transition: { duration: 0.2 } 
                }}
                whileTap={{ scale: 0.98 }}
              >
                {/* Icon container */}
                <div className="relative mb-6">
                  <div className={`h-14 w-14 sm:h-16 sm:w-16 rounded-2xl bg-gradient-to-br ${feature.color} p-0.5 group-hover:scale-110 transition-transform duration-300`}>
                    <div className="h-full w-full rounded-2xl bg-background flex items-center justify-center">
                      <Icon className="h-6 w-6 sm:h-7 sm:w-7 text-primary group-hover:text-accent transition-colors duration-300" />
                    </div>
                  </div>
                  {/* Glow effect */}
                  <div className={`absolute inset-0 h-14 w-14 sm:h-16 sm:w-16 rounded-2xl bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-300`} />
                </div>
                
                {/* Content */}
                <div className="space-y-3">
                  <h3 className="text-lg sm:text-xl font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed group-hover:text-foreground/80 transition-colors duration-300">
                    {feature.description}
                  </p>
                </div>
                
                {/* Hover indicator */}
                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                </div>
              </motion.div>
            )
          })}
        </motion.div>
        
        {/* Bottom CTA */}
        <motion.div 
          className="text-center mt-12 sm:mt-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <p className="text-sm sm:text-base text-muted-foreground mb-6">
            Ready to enhance your images with AI?
          </p>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Badge 
              className="px-6 py-3 text-sm font-semibold bg-gradient-to-r from-primary to-accent text-primary-foreground cursor-pointer hover:shadow-lg hover:shadow-primary/25 transition-all duration-300"
            >
              <Zap className="w-4 h-4 mr-2" />
              Get Started Free
            </Badge>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}