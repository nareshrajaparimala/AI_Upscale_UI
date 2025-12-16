"use client"

import { useRef, useState } from "react"
import { motion, useInView } from "motion/react"
import { Camera, Download, Sparkles } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

const processSteps = [
  {
    number: 1,
    title: "Upload Your Images",
    description: "Drag and drop any image format - PNG, JPG, WebP, and more. Up to 10 images at once.",
    icon: <Camera className="h-5 w-5" />,
    images: ["/example1.png", "/example2.png", "/example3.png"],
    color: "from-primary to-accent"
  },
  {
    number: 2,
    title: "AI Enhancement Magic",
    description: "Our advanced AI analyzes and enhances every pixel in under 30 seconds.",
    icon: <Sparkles className="h-5 w-5" />,
    processingImage: "/blur.png",
    color: "from-accent to-secondary"
  },
  {
    number: 3,
    title: "Download 4K Results",
    description: "Get your stunning high-resolution images instantly with one-click download.",
    icon: <Download className="h-5 w-5" />,
    resultImages: ["/result1.png", "/result2.png", "/result3.png"],
    color: "from-secondary to-primary"
  }
]

function ProcessStep({ step, isActive, index }: { step: typeof processSteps[0], isActive: boolean, index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  const renderVisual = () => {
    if (index === 0) {
      return (
        <div className="grid grid-cols-3 gap-2 p-4">
          {step.images?.map((img, i) => (
            <motion.div
              key={`upload-${i}`}
              className="aspect-square rounded-lg overflow-hidden bg-muted"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0.5, y: 10 }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <img src={img} alt="Upload example" className="w-full h-full object-cover" />
            </motion.div>
          ))}
        </div>
      )
    }

    if (index === 1) {
      return (
        <motion.div
          className="relative"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0.5 }}
        >
          <img src={step.processingImage} alt="AI processing" className="rounded-lg w-full" />
          {isInView && (
            <motion.div 
              className="absolute inset-0 bg-primary/20 flex items-center justify-center rounded-lg"
              animate={{ opacity: [0, 1, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
            </motion.div>
          )}
        </motion.div>
      )
    }

    return (
      <div className="grid grid-cols-3 gap-2 p-4">
        {step.resultImages?.map((img, i) => (
          <motion.div
            key={`result-${i}`}
            className="aspect-square rounded-lg overflow-hidden bg-muted"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0.5, scale: 0.95 }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
          >
            <img src={img} alt="Result example" className="w-full h-full object-cover" />
          </motion.div>
        ))}
      </div>
    )
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30, scale: 0.9 }}
      animate={{ 
        opacity: isInView ? 1 : 0, 
        y: isInView ? 0 : 30,
        scale: isInView ? 1 : 0.9
      }}
      transition={{ duration: 0.6, delay: index * 0.15, ease: "easeOut" }}
      className={cn(
        "group relative flex flex-col items-center text-center",
        "feature-card p-6 sm:p-8 transition-all duration-300",
        "hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-2"
      )}
      whileHover={{ y: -8 }}
    >
      {/* Background gradient */}
      <div className={`absolute inset-0 bg-gradient-to-br ${step.color} opacity-5 rounded-2xl`} />
      
      {/* Step indicator */}
      <div className="relative mb-6 flex flex-col items-center gap-4">
        <div className="relative">
          <div className={`flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${step.color} p-0.5 group-hover:scale-110 transition-transform duration-300`}>
            <div className="flex h-full w-full items-center justify-center rounded-2xl bg-background">
              <span className="text-lg sm:text-xl font-bold text-primary">{step.number}</span>
            </div>
          </div>
          {/* Glow effect */}
          <div className={`absolute inset-0 h-14 w-14 sm:h-16 sm:w-16 rounded-2xl bg-gradient-to-br ${step.color} opacity-0 group-hover:opacity-30 blur-xl transition-opacity duration-300`} />
        </div>
        
        <div className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-xl bg-muted/50 text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary transition-all duration-300">
          {step.icon}
        </div>
      </div>

      {/* Visual content */}
      <div className="mb-6 w-full">
        {renderVisual()}
      </div>

      {/* Text content */}
      <div className="space-y-3 text-center">
        <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-foreground group-hover:text-primary transition-colors duration-300">
          {step.title}
        </h3>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-xs mx-auto">
          {step.description}
        </p>
      </div>
      
      {/* Connection line for desktop */}
      {index < processSteps.length - 1 && (
        <div className="hidden lg:block absolute top-8 -right-6 w-12 h-0.5 bg-gradient-to-r from-primary/50 to-transparent" />
      )}
    </motion.div>
  )
}

export default function ProcessSection() {
  const [activeStep, setActiveStep] = useState(0)
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

  return (
    <section ref={sectionRef} id="how-it-works" className="py-16 sm:py-20 md:py-32 bg-gradient-to-br from-background via-muted/10 to-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      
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
            <Sparkles className="w-3 h-3 mr-2" />
            Simple 3-Step Process
          </Badge>
          <h2 className="mobile-heading font-bold tracking-tight bg-gradient-to-br from-foreground to-muted-foreground bg-clip-text text-transparent">
            How It Works
          </h2>
          <p className="max-w-2xl mobile-text text-muted-foreground leading-relaxed">
            Transform your images with cutting-edge AI technology in just three simple steps. 
            No technical knowledge required - just upload, enhance, and download.
          </p>
        </motion.div>
        
        {/* Process steps */}
        <div className="grid gap-6 sm:gap-8 md:grid-cols-3 lg:gap-12 relative">
          {processSteps.map((step, index) => (
            <ProcessStep
              key={step.number}
              step={step}
              isActive={activeStep === index}
              index={index}
            />
          ))}
        </div>
        
        {/* Mobile step indicator */}
        <div className="flex justify-center mt-8 sm:mt-12 md:hidden">
          <div className="flex gap-2">
            {processSteps.map((_, index) => (
              <motion.div
                key={index}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === activeStep ? "bg-primary w-8" : "bg-muted-foreground/30"
                }`}
                whileHover={{ scale: 1.2 }}
                onClick={() => setActiveStep(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
