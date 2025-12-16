"use client"

import ImageUpscaleZone from "@/components/ImageUpscaleZone";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { ArrowLeft, Sparkles, Zap, Shield, Image as ImageIcon } from "lucide-react";
import { motion } from "motion/react";

const features = [
  {
    icon: Sparkles,
    title: "AI Enhancement",
    description: "Advanced algorithms"
  },
  {
    icon: Zap,
    title: "Fast Processing",
    description: "Results in seconds"
  },
  {
    icon: Shield,
    title: "Secure & Private",
    description: "Your data is safe"
  },
  {
    icon: ImageIcon,
    title: "4K Quality",
    description: "Ultra-high resolution"
  }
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
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
}

export default function UpscalePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/10 to-background">
      <div className="container mx-auto mobile-padding py-6 sm:py-8">
        <motion.div 
          className="max-w-6xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Header */}
          <motion.div variants={itemVariants} className="mb-6 sm:mb-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
              <Link href="/overview" className="w-fit">
                <Button variant="outline" className="group hover:bg-primary/10 transition-colors">
                  <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" />
                  Back to Overview
                </Button>
              </Link>
              
              <Badge className="w-fit px-4 py-2 bg-gradient-to-r from-green-500/20 to-emerald-500/20 border-green-500/30 text-green-600">
                <Sparkles className="w-3 h-3 mr-2" />
                AI Image Upscaler
              </Badge>
            </div>
          </motion.div>

          {/* Feature highlights */}
          <motion.div 
            variants={itemVariants}
            className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-8"
          >
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={index}
                  className="glass-card text-center p-3 sm:p-4"
                  whileHover={{ scale: 1.05, y: -2 }}
                  transition={{ duration: 0.2 }}
                >
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6 mx-auto mb-2 text-primary" />
                  <div className="text-xs sm:text-sm font-semibold text-foreground mb-1">
                    {feature.title}
                  </div>
                  <div className="text-2xs sm:text-xs text-muted-foreground">
                    {feature.description}
                  </div>
                </motion.div>
              )
            })}
          </motion.div>

          {/* Main upscale card */}
          <motion.div variants={itemVariants}>
            <Card className="glass-card border-white/20 shadow-2xl">
              <CardHeader className="text-center pb-4">
                <CardTitle className="mobile-heading font-bold bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
                  AI Image Upscaler
                </CardTitle>
                <CardDescription className="mobile-text text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                  Transform your images with cutting-edge AI technology. Upload any image format 
                  and enhance it to stunning 4K quality in seconds. Download your high-resolution 
                  results instantly.
                </CardDescription>
              </CardHeader>
              <CardContent className="p-4 sm:p-6">
                <ImageUpscaleZone />
              </CardContent>
            </Card>
          </motion.div>

          {/* Info section */}
          <motion.div 
            variants={itemVariants}
            className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
          >
            <div className="glass-card p-4 sm:p-6">
              <h3 className="font-semibold text-foreground mb-2 flex items-center">
                <Sparkles className="w-4 h-4 mr-2 text-primary" />
                How it works
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Our AI analyzes your image and intelligently enhances every pixel, 
                preserving details while dramatically improving resolution.
              </p>
            </div>
            
            <div className="glass-card p-4 sm:p-6">
              <h3 className="font-semibold text-foreground mb-2 flex items-center">
                <Shield className="w-4 h-4 mr-2 text-primary" />
                Privacy & Security
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Your images are processed securely and automatically deleted after 24 hours. 
                We never store or share your personal content.
              </p>
            </div>
            
            <div className="glass-card p-4 sm:p-6 sm:col-span-2 lg:col-span-1">
              <h3 className="font-semibold text-foreground mb-2 flex items-center">
                <ImageIcon className="w-4 h-4 mr-2 text-primary" />
                Supported Formats
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                PNG, JPG, JPEG, WebP, BMP, TIFF and more. 
                Maximum file size: 50MB total.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}