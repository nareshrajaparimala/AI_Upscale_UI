"use client"

import Link from "next/link";
import { Camera, Zap, Heart, Github, Twitter, Mail } from "lucide-react";
import { motion } from "motion/react";
import { Badge } from "./ui/badge";

export default function Footer() {
  return (
    <footer className="border-t bg-gradient-to-br from-muted/20 to-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      
      <div className="container relative z-10 mobile-padding py-12 sm:py-16">
        <div className="grid gap-8 sm:gap-12 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <motion.div 
            className="space-y-4 sm:col-span-2 lg:col-span-1"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link href="/" className="flex items-center gap-2 font-bold text-lg sm:text-xl group">
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className="relative"
              >
                <Zap className="h-5 w-5 sm:h-6 sm:w-6 text-primary group-hover:text-accent transition-colors" />
                <div className="absolute inset-0 bg-primary/20 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.div>
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                AI Upscaler
              </span>
            </Link>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-xs">
              Transform your images with cutting-edge AI technology. 
              Professional 4K enhancement in seconds.
            </p>
            <div className="flex gap-3">
              <motion.a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-muted/50 flex items-center justify-center text-muted-foreground hover:bg-primary/20 hover:text-primary transition-all duration-200"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Github className="w-4 h-4" />
              </motion.a>
              <motion.a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-muted/50 flex items-center justify-center text-muted-foreground hover:bg-primary/20 hover:text-primary transition-all duration-200"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Twitter className="w-4 h-4" />
              </motion.a>
              <motion.a
                href="mailto:support@example.com"
                className="w-8 h-8 rounded-full bg-muted/50 flex items-center justify-center text-muted-foreground hover:bg-primary/20 hover:text-primary transition-all duration-200"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Mail className="w-4 h-4" />
              </motion.a>
            </div>
          </motion.div>
          {/* Product */}
          <motion.div 
            className="space-y-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="text-sm font-semibold text-foreground mb-4">Product</h3>
            <ul className="space-y-3">
              <li>
                <Link href="#how-it-works" className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200 flex items-center group">
                  <span className="w-1 h-1 bg-primary rounded-full mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="#examples" className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200 flex items-center group">
                  <span className="w-1 h-1 bg-primary rounded-full mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  Examples
                </Link>
              </li>
              <li>
                <Link href="#pricing" className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200 flex items-center group">
                  <span className="w-1 h-1 bg-primary rounded-full mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="/upscale" className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200 flex items-center group">
                  <span className="w-1 h-1 bg-primary rounded-full mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  Try Now
                </Link>
              </li>
            </ul>
          </motion.div>
          {/* Resources */}
          <motion.div 
            className="space-y-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-sm font-semibold text-foreground mb-4">Resources</h3>
            <ul className="space-y-3">
              <li>
                <Link 
                  href="https://github.com" 
                  className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200 flex items-center group"
                  target="_blank"
                >
                  <span className="w-1 h-1 bg-primary rounded-full mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  GitHub
                </Link>
              </li>
              <li>
                <Link 
                  href="/docs" 
                  className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200 flex items-center group"
                >
                  <span className="w-1 h-1 bg-primary rounded-full mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  Documentation
                </Link>
              </li>
              <li>
                <Link 
                  href="/api" 
                  className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200 flex items-center group"
                >
                  <span className="w-1 h-1 bg-primary rounded-full mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  API Reference
                </Link>
              </li>
              <li>
                <Link 
                  href="/blog" 
                  className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200 flex items-center group"
                >
                  <span className="w-1 h-1 bg-primary rounded-full mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  Blog
                </Link>
              </li>
            </ul>
          </motion.div>
          {/* Support */}
          <motion.div 
            className="space-y-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="text-sm font-semibold text-foreground mb-4">Support</h3>
            <ul className="space-y-3">
              <li>
                <Link 
                  href="/help" 
                  className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200 flex items-center group"
                >
                  <span className="w-1 h-1 bg-primary rounded-full mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  Help Center
                </Link>
              </li>
              <li>
                <Link 
                  href="mailto:support@example.com" 
                  className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200 flex items-center group"
                >
                  <span className="w-1 h-1 bg-primary rounded-full mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  Contact Us
                </Link>
              </li>
              <li>
                <Link 
                  href="/privacy" 
                  className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200 flex items-center group"
                >
                  <span className="w-1 h-1 bg-primary rounded-full mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link 
                  href="/terms" 
                  className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200 flex items-center group"
                >
                  <span className="w-1 h-1 bg-primary rounded-full mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  Terms of Service
                </Link>
              </li>
            </ul>
          </motion.div>
        </div>
        {/* Bottom section */}
        <motion.div 
          className="mt-12 sm:mt-16 pt-8 border-t border-white/10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6">
            <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
              <p className="text-sm text-muted-foreground">
                © {new Date().getFullYear()} AI Upscaler. All rights reserved.
              </p>
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">Made with</span>
                <Heart className="w-3 h-3 text-red-500 animate-pulse" />
                <span className="text-sm text-muted-foreground">for creators</span>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-xs bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20 text-primary">
                <Zap className="w-3 h-3 mr-1" />
                Powered by AI
              </Badge>
            </div>
          </div>
          
          <div className="mt-6 text-center">
            <p className="text-xs text-muted-foreground">
              Built with{" "}
              <Link
                href="https://nextjs.org/"
                className="text-primary hover:underline"
                target="_blank"
              >
                Next.js
              </Link>
              ,{" "}
              <Link
                href="https://supabase.com/"
                className="text-primary hover:underline"
                target="_blank"
              >
                Supabase
              </Link>
              ,{" "}
              <Link
                href="https://tailwindcss.com/"
                className="text-primary hover:underline"
                target="_blank"
              >
                Tailwind CSS
              </Link>
              , and{" "}
              <Link
                href="https://www.framer.com/motion/"
                className="text-primary hover:underline"
                target="_blank"
              >
                Framer Motion
              </Link>
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
