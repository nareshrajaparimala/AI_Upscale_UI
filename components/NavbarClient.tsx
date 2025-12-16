"use client"

import { AvatarIcon } from "@radix-ui/react-icons";
import { Camera, Menu, X, Zap, Home, CreditCard, User, LogOut } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";
import Link from "next/link";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import React, { useState, useEffect } from "react";
import ClientSideCredits from "./realtime/ClientSideCredits";
import { ThemeToggle } from "./homepage/theme-toggle";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";

interface NavbarProps {
  user?: any;
  credits?: any;
}

export default function NavbarClient({ user, credits }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { href: "/overview", label: "Dashboard", icon: Home },
    { href: "/upscale", label: "Upscale Images", icon: Zap },
    { href: "/credits", label: "Get Credits", icon: CreditCard },
  ];

  return (
    <motion.header 
      className={cn(
        "sticky top-0 z-[100] w-full transition-all duration-300",
        isScrolled 
          ? "border-b bg-background/80 backdrop-blur-xl shadow-lg" 
          : "border-b border-transparent bg-background/60 backdrop-blur-sm"
      )}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="container flex h-16 sm:h-18 items-center justify-between mobile-padding">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-bold text-base sm:text-lg group">
          <motion.div
            className="relative"
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.6 }}
          >
            <Camera className="h-4 w-4 sm:h-5 sm:w-5 text-primary group-hover:text-accent transition-colors" />
            <div className="absolute inset-0 bg-primary/20 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity" />
          </motion.div>
          <span className="text-foreground group-hover:text-primary transition-colors">
            AI Upscaler
          </span>
        </Link>
        
        {/* Desktop Navigation */}
        {user && (
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.href} href={item.href}>
                  <Button 
                    variant="ghost" 
                    className="group relative px-4 py-2 text-sm font-medium hover:bg-primary/10 transition-all duration-200"
                  >
                    <Icon className="h-4 w-4 mr-2 group-hover:text-primary transition-colors" />
                    {item.label}
                    <motion.div
                      className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-primary to-accent"
                      initial={{ width: 0 }}
                      whileHover={{ width: "100%" }}
                      transition={{ duration: 0.2 }}
                    />
                  </Button>
                </Link>
              );
            })}
          </nav>
        )}

        {/* Right side */}
        <div className="flex items-center gap-2 sm:gap-4">
          <ThemeToggle />
          
          {!user ? (
            <div className="flex items-center gap-2 sm:gap-3">
              <Link href="/login" className="hidden sm:block">
                <Button variant="ghost" className="text-sm font-medium hover:text-primary transition-colors">
                  Login
                </Button>
              </Link>
              <Link href="/login">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button className="btn-gradient text-sm font-semibold px-4 py-2">
                    <Zap className="h-4 w-4 mr-2 sm:mr-1" />
                    <span className="hidden sm:inline">Start Upscaling</span>
                    <span className="sm:hidden">Start</span>
                  </Button>
                </motion.div>
              </Link>
            </div>
          ) : (
            <div className="flex items-center gap-2 sm:gap-4">
              {/* Credits - Desktop */}
              <div className="hidden sm:block">
                <ClientSideCredits creditsRow={credits ? credits : null} />
              </div>
              
              {/* Mobile Menu / Profile */}
              <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" className="flex items-center gap-2 p-2 hover:bg-primary/10 rounded-lg">
                    {/* Mobile: Menu Icon */}
                    <div className="sm:hidden">
                      <Menu className="h-5 w-5" />
                    </div>
                    {/* Desktop: Profile */}
                    <div className="hidden sm:flex items-center gap-2">
                      <motion.div 
                        className="w-8 h-8 rounded-full bg-gradient-to-r from-primary to-accent flex items-center justify-center shadow-lg"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <AvatarIcon className="w-4 h-4 text-white" />
                      </motion.div>
                      <div className="text-left">
                        <p className="text-xs font-medium text-foreground truncate max-w-[100px]">
                          {user.email?.split('@')[0]}
                        </p>
                        <p className="text-xs text-foreground opacity-70">Profile</p>
                      </div>
                    </div>
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-80 sm:w-96 p-0 z-[150] mt-16">
                  <div className="flex flex-col h-full">
                    {/* Header */}
                    <div className="p-6 border-b bg-gradient-to-r from-primary/10 to-accent/10">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <motion.div 
                            className="w-10 h-10 rounded-full bg-gradient-to-r from-primary to-accent flex items-center justify-center shadow-lg"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                          >
                            <AvatarIcon className="w-5 h-5 text-white" />
                          </motion.div>
                          <div>
                            <p className="font-semibold text-sm text-foreground truncate max-w-[180px]">
                              {user.email}
                            </p>
                            <p className="text-xs text-foreground flex items-center gap-1">
                              <div className="w-2 h-2 bg-green-500 rounded-full" />
                              Premium User
                            </p>
                          </div>
                        </div>
                      </div>
                      
                      {/* Credits - Mobile */}
                      <div className="sm:hidden">
                        <ClientSideCredits creditsRow={credits ? credits : null} />
                      </div>
                    </div>
                    
                    {/* Navigation */}
                    <div className="flex-1 p-6">
                      <nav className="space-y-2">
                        {navItems.map((item, index) => {
                          const Icon = item.icon;
                          return (
                            <motion.div
                              key={item.href}
                              initial={{ opacity: 0, x: 20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: index * 0.1 }}
                            >
                              <Link 
                                href={item.href}
                                onClick={() => setIsMobileMenuOpen(false)}
                              >
                                <Button 
                                  variant="ghost" 
                                  className="w-full justify-start text-left p-4 h-auto hover:bg-primary/10 group"
                                >
                                  <Icon className="h-5 w-5 mr-3 group-hover:text-primary transition-colors" />
                                  <span className="font-medium">{item.label}</span>
                                </Button>
                              </Link>
                            </motion.div>
                          );
                        })}
                      </nav>
                    </div>
                    
                    {/* Footer */}
                    <div className="p-6 border-t">
                      <form action="/auth/sign-out" method="post">
                        <Button
                          type="submit"
                          variant="outline"
                          className="w-full justify-start text-left p-4 h-auto hover:bg-destructive/10 hover:text-destructive hover:border-destructive/30"
                        >
                          <LogOut className="h-5 w-5 mr-3" />
                          <span className="font-medium">Sign Out</span>
                        </Button>
                      </form>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
              

            </div>
          )}
        </div>
      </div>
    </motion.header>
  );
}