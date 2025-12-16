"use client"

import ClientSideModelsList from "@/components/realtime/ClientSideModelsList";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { motion } from "motion/react";
import { Zap, Image as ImageIcon, CreditCard, TrendingUp, Sparkles, ArrowRight } from "lucide-react";

const quickActions = [
  {
    title: "Upscale Images",
    description: "Transform your images with AI",
    icon: Zap,
    href: "/upscale",
    color: "from-primary to-accent",
    featured: true
  },
  {
    title: "Get Credits",
    description: "Purchase enhancement credits",
    icon: CreditCard,
    href: "/credits",
    color: "from-accent to-secondary"
  },
  {
    title: "View Gallery",
    description: "Browse your enhanced images",
    icon: ImageIcon,
    href: "/gallery",
    color: "from-secondary to-primary"
  }
]

const stats = [
  { label: "Images Enhanced", value: "1,234", icon: ImageIcon, change: "+12%" },
  { label: "Credits Used", value: "45", icon: CreditCard, change: "+8%" },
  { label: "Quality Score", value: "98%", icon: TrendingUp, change: "+2%" },
]

interface OverviewClientProps {
  user: any;
  models: any[];
}

export default function OverviewClient({ user, models }: OverviewClientProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/10 to-background">
      <div className="container mx-auto mobile-padding py-6 sm:py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6 sm:space-y-8"
        >
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="mobile-heading font-bold bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
                Welcome back!
              </h1>
              <p className="text-muted-foreground mobile-text mt-2">
                Ready to enhance more images with AI?
              </p>
            </div>
            <Badge className="w-fit px-4 py-2 bg-gradient-to-r from-primary/20 to-accent/20 border-primary/30 text-primary">
              <Sparkles className="w-3 h-3 mr-2" />
              Premium User
            </Badge>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="glass-card hover:shadow-lg transition-all duration-200">
                    <CardContent className="p-4 sm:p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                          <p className="text-2xl sm:text-3xl font-bold text-foreground">{stat.value}</p>
                          <p className="text-xs text-green-500 flex items-center mt-1">
                            <TrendingUp className="w-3 h-3 mr-1" />
                            {stat.change}
                          </p>
                        </div>
                        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                          <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </div>

          {/* Quick Actions */}
          <div className="space-y-4">
            <h2 className="text-lg sm:text-xl font-semibold text-foreground">Quick Actions</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {quickActions.map((action, index) => {
                const Icon = action.icon
                return (
                  <motion.div
                    key={action.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                    whileHover={{ y: -5 }}
                    className={action.featured ? "sm:col-span-2 lg:col-span-1" : ""}
                  >
                    <Link href={action.href}>
                      <Card className={`feature-card group cursor-pointer h-full ${
                        action.featured ? "border-primary/50" : ""
                      }`}>
                        <CardContent className="p-4 sm:p-6 h-full flex flex-col">
                          <div className="flex items-start justify-between mb-4">
                            <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br ${action.color} p-0.5`}>
                              <div className="w-full h-full rounded-2xl bg-background flex items-center justify-center">
                                <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-primary" />
                              </div>
                            </div>
                            {action.featured && (
                              <Badge className="bg-gradient-to-r from-primary to-accent text-primary-foreground text-xs">
                                Popular
                              </Badge>
                            )}
                          </div>
                          
                          <div className="flex-1">
                            <h3 className="font-semibold text-foreground mb-2 text-base sm:text-lg">
                              {action.title}
                            </h3>
                            <p className="text-sm text-muted-foreground mb-4">
                              {action.description}
                            </p>
                          </div>
                          
                          <div className="flex items-center text-primary text-sm font-medium group-hover:text-accent transition-colors">
                            Get Started
                            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  </motion.div>
                )
              })}
            </div>
          </div>

          {/* Models List */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <ClientSideModelsList serverModels={models} />
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}