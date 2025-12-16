"use client"

import Link from "next/link"
import { ArrowRight, Sparkles, Zap, Star, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { motion } from "motion/react"
import ThreeDBeforeAfterGallery from "@/components/homepage/3d-before-after-gallery"

const stats = [
  { icon: Users, value: "50K+", label: "Happy Users" },
  { icon: Star, value: "4.9", label: "Rating" },
  { icon: Zap, value: "2min", label: "Processing" },
  { icon: Sparkles, value: "4K", label: "Quality" },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
}

const floatingVariants = {
  animate: {
    y: [-10, 10, -10],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
}

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-mesh min-h-screen flex items-center py-12 sm:py-16 md:py-20">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 left-10 w-32 h-32 bg-primary/10 rounded-full blur-xl"
          variants={floatingVariants}
          animate="animate"
        />
        <motion.div
          className="absolute top-40 right-20 w-24 h-24 bg-accent/10 rounded-full blur-xl"
          variants={floatingVariants}
          animate="animate"
          transition={{ delay: 1 }}
        />
        <motion.div
          className="absolute bottom-20 left-1/4 w-40 h-40 bg-secondary/10 rounded-full blur-xl"
          variants={floatingVariants}
          animate="animate"
          transition={{ delay: 2 }}
        />
      </div>

      <div className="container relative z-10 mobile-padding">
        <motion.div
          className="mx-auto max-w-4xl text-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Badge */}
          <motion.div variants={itemVariants} className="mb-6">
            <Badge className="mb-4 px-4 py-2 text-xs sm:text-sm font-semibold bg-gradient-to-r from-primary/20 to-accent/20 border-primary/30 text-primary hover:from-primary/30 hover:to-accent/30 transition-all duration-300" variant="outline">
              <Sparkles className="w-3 h-3 mr-2" />
              #1 AI IMAGE UPSCALER
            </Badge>
          </motion.div>

          {/* Main heading */}
          <motion.h1 
            variants={itemVariants}
            className="mobile-heading font-bold tracking-tight mb-6 bg-gradient-to-br from-foreground via-foreground to-muted-foreground bg-clip-text text-transparent"
          >
            Transform Your Images with{" "}
            <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent animate-pulse-glow">
              AI-Powered Upscaling
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p 
            variants={itemVariants}
            className="text-muted-foreground mobile-text max-w-2xl mx-auto mb-8 leading-relaxed"
          >
            Enhance your images to stunning 4K quality in seconds. Our advanced AI technology 
            preserves details while dramatically improving resolution and clarity.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-col sm:flex-row justify-center gap-4 mb-12"
          >
            <Link href="/login" className="w-full sm:w-auto">
              <Button 
                size="lg" 
                className="group w-full sm:w-auto btn-gradient text-base font-semibold px-8 py-4 h-auto"
              >
                Start Upscaling Now
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
            <Link href="#demo" className="w-full sm:w-auto">
              <Button 
                variant="outline" 
                size="lg" 
                className="w-full sm:w-auto btn-glass text-base font-semibold px-8 py-4 h-auto"
              >
                See Demo
              </Button>
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div 
            variants={itemVariants}
            className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-8 mb-16 max-w-2xl mx-auto"
          >
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <motion.div
                  key={stat.label}
                  className="glass-card text-center p-4"
                  whileHover={{ scale: 1.05, y: -5 }}
                  transition={{ duration: 0.2 }}
                >
                  <Icon className="w-6 h-6 mx-auto mb-2 text-primary" />
                  <div className="text-xl sm:text-2xl font-bold text-foreground">{stat.value}</div>
                  <div className="text-xs sm:text-sm text-muted-foreground">{stat.label}</div>
                </motion.div>
              )
            })}
          </motion.div>
        </motion.div>

        {/* Interactive Gallery */}
        <motion.div 
          variants={itemVariants}
          className="mt-8 sm:mt-12"
          id="demo"
        >
          <ThreeDBeforeAfterGallery />
        </motion.div>
      </div>
    </section>
  )
}