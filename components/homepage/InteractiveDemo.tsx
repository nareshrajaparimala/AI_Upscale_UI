"use client"

import { useState, useRef } from "react"
import { motion, AnimatePresence } from "motion/react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Play, Pause, RotateCcw, Zap, Sparkles } from "lucide-react"
import Image from "next/image"

const demoSteps = [
  {
    title: "Original Image",
    description: "Low resolution, pixelated",
    image: "/demo/original.jpg",
    quality: "480p"
  },
  {
    title: "AI Processing",
    description: "Analyzing and enhancing pixels",
    image: "/demo/processing.jpg",
    quality: "Processing..."
  },
  {
    title: "Enhanced Result",
    description: "Crystal clear, 4K quality",
    image: "/demo/enhanced.jpg",
    quality: "4K"
  }
]

export default function InteractiveDemo() {
  const [currentStep, setCurrentStep] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  const startDemo = () => {
    setIsPlaying(true)
    setCurrentStep(0)
    setProgress(0)
    
    intervalRef.current = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          setCurrentStep(prevStep => {
            if (prevStep >= demoSteps.length - 1) {
              setIsPlaying(false)
              return prevStep
            }
            return prevStep + 1
          })
          return 0
        }
        return prev + 2
      })
    }, 50)
  }

  const stopDemo = () => {
    setIsPlaying(false)
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
    }
  }

  const resetDemo = () => {
    stopDemo()
    setCurrentStep(0)
    setProgress(0)
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <Badge className="mb-4 px-4 py-2 bg-gradient-to-r from-primary/20 to-accent/20 border-primary/30 text-primary">
          <Sparkles className="w-3 h-3 mr-2" />
          Interactive Demo
        </Badge>
        <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
          See AI Enhancement in Action
        </h3>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Watch how our AI transforms low-resolution images into stunning 4K quality in real-time.
        </p>
      </div>

      {/* Demo Container */}
      <div className="relative bg-card/50 backdrop-blur-sm rounded-2xl border border-white/10 p-6 sm:p-8">
        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-foreground">
              {demoSteps[currentStep].title}
            </span>
            <span className="text-xs text-muted-foreground">
              Step {currentStep + 1} of {demoSteps.length}
            </span>
          </div>
          <div className="w-full bg-muted/30 rounded-full h-2">
            <motion.div
              className="bg-gradient-to-r from-primary to-accent h-2 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${(currentStep / (demoSteps.length - 1)) * 100}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>

        {/* Image Display */}
        <div className="relative aspect-video rounded-xl overflow-hidden bg-muted/20 mb-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0"
            >
              {/* Placeholder for demo image */}
              <div className="w-full h-full bg-gradient-to-br from-muted/40 to-muted/20 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                    <Zap className="w-8 h-8 text-primary" />
                  </div>
                  <h4 className="text-lg font-semibold text-foreground mb-2">
                    {demoSteps[currentStep].title}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {demoSteps[currentStep].description}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Quality Badge */}
          <div className="absolute top-4 right-4">
            <Badge 
              className={`${
                currentStep === 2 
                  ? "bg-gradient-to-r from-green-500 to-emerald-500 text-white" 
                  : "bg-background/80 text-foreground"
              }`}
            >
              {demoSteps[currentStep].quality}
            </Badge>
          </div>

          {/* Processing Overlay */}
          {currentStep === 1 && isPlaying && (
            <motion.div
              className="absolute inset-0 bg-primary/10 flex items-center justify-center"
              animate={{ opacity: [0.3, 0.7, 0.3] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              <div className="text-center">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full mx-auto mb-2"
                />
                <p className="text-sm font-medium text-primary">AI Processing...</p>
              </div>
            </motion.div>
          )}
        </div>

        {/* Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <div className="flex gap-3">
            <Button
              onClick={isPlaying ? stopDemo : startDemo}
              className="btn-gradient"
              disabled={currentStep === demoSteps.length - 1 && !isPlaying}
            >
              {isPlaying ? (
                <>
                  <Pause className="w-4 h-4 mr-2" />
                  Pause Demo
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 mr-2" />
                  Start Demo
                </>
              )}
            </Button>
            
            <Button
              onClick={resetDemo}
              variant="outline"
              className="hover:bg-primary/10"
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Reset
            </Button>
          </div>

          <div className="flex gap-2">
            {demoSteps.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentStep(index)}
                className={`w-2 h-2 rounded-full transition-all duration-200 ${
                  index === currentStep 
                    ? "bg-primary w-6" 
                    : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}