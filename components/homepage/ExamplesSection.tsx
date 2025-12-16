"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { motion, AnimatePresence } from "motion/react"
import { useInView } from "motion/react"
import { useRef, useState } from "react"
import { Eye, Zap, ArrowRight, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"

interface ExampleImage {
  before: string
  after: string
  category: string
}

const examples: ExampleImage[] = [
  {
    before: "/homepage/before0001.png",
    after: "/homepage/example0001.png",
    category: "Portrait"
  },
  {
    before: "/homepage/before0002.png",
    after: "/homepage/example0002.png",
    category: "Professional"
  },
  {
    before: "/homepage/before0001.png",
    after: "/homepage/example0003.png",
    category: "Corporate"
  },
  {
    before: "/homepage/before0002.png",
    after: "/homepage/example0004.png",
    category: "Creative"
  },
  {
    before: "/homepage/before0001.png",
    after: "/homepage/example0005.png",
    category: "Business"
  },
  {
    before: "/homepage/before0002.png",
    after: "/homepage/example0006.png",
    category: "Executive"
  },
  {
    before: "/homepage/before0001.png",
    after: "/homepage/example0007.png",
    category: "Modern"
  },
  {
    before: "/homepage/before0002.png",
    after: "/homepage/example0008.png",
    category: "Elegant"
  }
]

function BeforeAfterCard({ example, index }: { example: ExampleImage; index: number }) {
  const [isHovered, setIsHovered] = useState(false)
  const [showAfter, setShowAfter] = useState(false)
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative overflow-hidden rounded-2xl bg-card border border-white/10 hover:border-primary/30 transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
    >
      <div className="aspect-[3/4] relative overflow-hidden">
        <AnimatePresence mode="wait">
          {!showAfter ? (
            <motion.div
              key="before"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0"
            >
              <Image
                src={example.before || "/placeholder.svg"}
                alt="Original Image"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-sm text-white px-2 py-1 rounded-full text-xs font-medium">
                Original
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="after"
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0"
            >
              <Image
                src={example.after || "/placeholder.svg"}
                alt="AI Enhanced Image"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 bg-gradient-to-r from-primary to-accent text-white px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                AI Enhanced
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        
        {/* Hover overlay */}
        <motion.div
          className="absolute inset-0 bg-black/20 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <Button
            variant="secondary"
            size="sm"
            className="bg-white/90 text-black hover:bg-white transition-all duration-200"
            onClick={() => setShowAfter(!showAfter)}
          >
            <Eye className="w-4 h-4 mr-2" />
            {showAfter ? "Show Original" : "Show Enhanced"}
          </Button>
        </motion.div>
        
        {/* Category badge */}
        <div className="absolute top-3 right-3 bg-background/80 backdrop-blur-sm text-foreground px-2 py-1 rounded-full text-xs font-medium border border-white/20">
          {example.category}
        </div>
      </div>
    </motion.div>
  )
}

export default function ExamplesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [selectedCategory, setSelectedCategory] = useState("All")
  
  const categories = ["All", ...Array.from(new Set(examples.map(ex => ex.category)))]
  const filteredExamples = selectedCategory === "All" 
    ? examples 
    : examples.filter(ex => ex.category === selectedCategory)

  return (
    <section ref={ref} id="examples" className="border-t py-16 sm:py-20 md:py-32 bg-gradient-to-br from-muted/20 via-background to-muted/10 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/3 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      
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
            <Eye className="w-3 h-3 mr-2" />
            See the Results
          </Badge>
          <h2 className="mobile-heading font-bold tracking-tight bg-gradient-to-br from-foreground to-muted-foreground bg-clip-text text-transparent">
            Stunning AI{" "}
            <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
              Transformations
            </span>
          </h2>
          <p className="max-w-2xl mobile-text text-muted-foreground leading-relaxed">
            See how our advanced AI technology transforms ordinary images into extraordinary 
            high-resolution masterpieces. Every pixel enhanced with precision.
          </p>
        </motion.div>
        
        {/* Category filters */}
        <motion.div 
          className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8 sm:mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              size="sm"
              className={cn(
                "text-xs sm:text-sm transition-all duration-200",
                selectedCategory === category 
                  ? "bg-gradient-to-r from-primary to-accent text-primary-foreground" 
                  : "hover:bg-primary/10 hover:text-primary"
              )}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </Button>
          ))}
        </motion.div>
        
        {/* Examples grid */}
        <motion.div 
          className="grid gap-4 sm:gap-6 grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <AnimatePresence mode="wait">
            {filteredExamples.map((example, i) => (
              <BeforeAfterCard key={`${selectedCategory}-${i}`} example={example} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>
        
        {/* CTA */}
        <motion.div 
          className="mt-12 sm:mt-16 flex flex-col sm:flex-row justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <Link href="/login" className="w-full sm:w-auto">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button className="w-full sm:w-auto btn-gradient text-base font-semibold px-8 py-3 h-auto">
                <Zap className="w-4 h-4 mr-2" />
                Try It Now
              </Button>
            </motion.div>
          </Link>
          <Link href="#demo" className="w-full sm:w-auto">
            <Button variant="outline" className="w-full sm:w-auto text-base font-semibold px-8 py-3 h-auto hover:bg-primary/10">
              View More Examples
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}