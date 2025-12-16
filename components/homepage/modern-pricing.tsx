"use client"

import Link from "next/link"
import type React from "react"
import { Check, Zap, Star, Crown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { motion } from "motion/react"
import { cn } from "@/lib/utils"

interface PricingFeature {
  icon: React.ReactNode
  text: string
  tooltip?: string
}

interface PricingTier {
  title: string
  price: string
  originalPrice?: string
  description: string
  features: string[]
  buttonText: string
  popular?: boolean
  bestValue?: boolean
  color: string
  savings?: string
}

export default function ModernPricing() {
  const tiers: PricingTier[] = [
    {
      title: "Starter",
      price: "$2.99",
      originalPrice: "$9.99",
      description: "Perfect for trying out our AI enhancement technology.",
      features: [
        "1 Image Enhancement",
        "Up to 4K Resolution",
        "Instant Download",
        "24/7 Support"
      ],
      buttonText: "Get Started",
      color: "from-primary to-accent",
      savings: "Save 70%"
    },
    {
      title: "Popular",
      price: "$7.99",
      originalPrice: "$29.99",
      description: "Most popular choice for content creators and professionals.",
      features: [
        "3 Image Enhancements",
        "Up to 4K Resolution",
        "Priority Processing",
        "Batch Download",
        "Advanced AI Models",
        "24/7 Priority Support"
      ],
      buttonText: "Most Popular",
      popular: true,
      color: "from-accent to-secondary",
      savings: "Save 73%"
    },
    {
      title: "Pro",
      price: "$19.99",
      originalPrice: "$99.99",
      description: "Best value for businesses and power users.",
      features: [
        "10 Image Enhancements",
        "Up to 8K Resolution",
        "Lightning Fast Processing",
        "Bulk Operations",
        "Premium AI Models",
        "API Access",
        "White-label Options",
        "Dedicated Support"
      ],
      buttonText: "Best Value",
      bestValue: true,
      color: "from-secondary to-primary",
      savings: "Save 80%"
    },
  ]

  return (
    <div className="mx-auto max-w-6xl">
      <div className="flex flex-col items-center justify-center space-y-6 sm:space-y-8">
        {/* Pricing Cards */}
        <div className="grid gap-6 sm:gap-8 md:grid-cols-3 w-full">
          {tiers.map((tier, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={cn(
                "relative group",
                tier.popular && "md:scale-105 md:-mt-4"
              )}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
            >
              <div
                className={cn(
                  "pricing-card h-full flex flex-col",
                  tier.popular && "pricing-card-popular border-2",
                  tier.bestValue && "border-2 border-secondary"
                )}
              >
                {/* Badges */}
                {tier.popular && (
                  <div className="pricing-badge flex items-center gap-1">
                    <Star className="w-3 h-3" />
                    Most Popular
                  </div>
                )}

                {tier.bestValue && (
                  <div className="absolute -top-3 right-4 rounded-full bg-gradient-to-r from-secondary to-accent px-3 py-1.5 text-xs font-semibold text-white shadow-lg">
                    <span className="flex items-center gap-1">
                      <Crown className="w-3 h-3" />
                      Best Value
                    </span>
                  </div>
                )}

                {tier.savings && (
                  <div className="absolute -top-2 -left-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white text-xs font-bold px-2 py-1 rounded-full transform -rotate-12">
                    {tier.savings}
                  </div>
                )}

                {/* Header */}
                <div className="text-center mb-6">
                  <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-2">{tier.title}</h3>
                  
                  <div className="flex items-center justify-center gap-2 mb-2">
                    {tier.originalPrice && (
                      <span className="text-lg text-muted-foreground line-through">
                        {tier.originalPrice}
                      </span>
                    )}
                    <span className={`text-3xl sm:text-4xl font-extrabold bg-gradient-to-r ${tier.color} bg-clip-text text-transparent`}>
                      {tier.price}
                    </span>
                  </div>
                  
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {tier.description}
                  </p>
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-8 flex-1">
                  {tier.features.map((feature, featureIndex) => (
                    <motion.li 
                      key={featureIndex} 
                      className="pricing-feature text-sm"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: (index * 0.1) + (featureIndex * 0.05) }}
                    >
                      <div className={`h-5 w-5 rounded-full bg-gradient-to-r ${tier.color} p-0.5 flex-shrink-0`}>
                        <div className="h-full w-full rounded-full bg-background flex items-center justify-center">
                          <Check className="h-3 w-3 text-primary" />
                        </div>
                      </div>
                      <span className="text-foreground">{feature}</span>
                    </motion.li>
                  ))}
                </ul>
                
                {/* CTA Button */}
                <Link href="/login" className="block w-full" aria-label={`Select ${tier.title} plan`}>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button
                      className={cn(
                        "w-full font-semibold py-3 h-auto text-base",
                        tier.popular || tier.bestValue
                          ? "btn-gradient"
                          : "bg-muted hover:bg-muted/80 text-foreground"
                      )}
                      aria-label={`Select ${tier.title} plan`}
                    >
                      {tier.popular && <Star className="w-4 h-4 mr-2" />}
                      {tier.bestValue && <Crown className="w-4 h-4 mr-2" />}
                      {!tier.popular && !tier.bestValue && <Zap className="w-4 h-4 mr-2" />}
                      {tier.buttonText}
                    </Button>
                  </motion.div>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footer */}
        <motion.div 
          className="text-center space-y-4 max-w-2xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <div className="flex flex-wrap justify-center gap-4 text-xs sm:text-sm text-muted-foreground">
            <Badge variant="outline" className="text-xs">
              <Check className="w-3 h-3 mr-1" />
              30-day money back
            </Badge>
            <Badge variant="outline" className="text-xs">
              <Check className="w-3 h-3 mr-1" />
              Secure payments
            </Badge>
            <Badge variant="outline" className="text-xs">
              <Check className="w-3 h-3 mr-1" />
              Cancel anytime
            </Badge>
          </div>
          
          <p className="text-sm text-muted-foreground">
            Need a custom solution for your business?{" "}
            <Link 
              href="/contact" 
              className="text-primary hover:underline font-medium"
              aria-label="Contact our sales team">
              Contact our team
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  )
}



