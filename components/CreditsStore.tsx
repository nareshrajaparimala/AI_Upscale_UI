"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/components/ui/use-toast";
import { initializePaddle, Paddle } from "@paddle/paddle-js";
import { useEffect, useState } from "react";
import { FaCoins, FaStar, FaCrown } from "react-icons/fa";

const creditPlans = [
  {
    id: "1-credit",
    credits: 1,
    price: "$2.99",
    priceId: process.env.NEXT_PUBLIC_PADDLE_PRICE_ONE_CREDIT,
    icon: FaCoins,
    popular: false,
    description: "Perfect for trying out"
  },
  {
    id: "3-credits",
    credits: 3,
    price: "$7.99",
    priceId: "pri_01kck9dxet3fdng26zv15jaajr", // You'll need to create this
    icon: FaStar,
    popular: true,
    description: "Most popular choice"
  },
  {
    id: "10-credits",
    credits: 10,
    price: "$19.99",
    priceId: "pri_01kck9dxet3fdng26zv15jaajr", // You'll need to create this
    icon: FaCrown,
    popular: false,
    description: "Best value for power users"
  }
];

export default function CreditsStore() {
  const [paddle, setPaddle] = useState<Paddle>();
  const { toast } = useToast();

  useEffect(() => {
    initializePaddle({
      environment: process.env.NEXT_PUBLIC_PADDLE_ENVIRONMENT as "sandbox" | "production",
      token: process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN!,
      seller: parseInt(process.env.NEXT_PUBLIC_PADDLE_SELLER_ID!),
    }).then((paddleInstance) => {
      if (paddleInstance) {
        setPaddle(paddleInstance);
      }
    });
  }, []);

  const handlePurchase = async (priceId: string, credits: number) => {
    if (!paddle) {
      toast({
        title: "Payment system not ready",
        description: "Please wait a moment and try again.",
        variant: "destructive",
      });
      return;
    }

    try {
      paddle.Checkout.open({
        items: [
          {
            priceId: priceId,
            quantity: 1,
          },
        ],
        customer: {
          email: "user@example.com", // You can get this from Supabase auth
        },
        customData: {
          credits: credits.toString(),
        },
      });
    } catch (error) {
      console.error("Payment error:", error);
      toast({
        title: "Payment failed",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold mb-2">Buy Credits</h1>
        <p className="text-gray-600">Choose the perfect credit pack for your needs</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
        {creditPlans.map((plan) => {
          const IconComponent = plan.icon;
          return (
            <Card 
              key={plan.id} 
              className={`relative ${plan.popular ? 'border-blue-500 shadow-lg scale-105' : ''}`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </span>
                </div>
              )}
              
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 p-3 bg-blue-100 rounded-full w-fit">
                  <IconComponent className="h-8 w-8 text-blue-600" />
                </div>
                <CardTitle className="text-2xl">{plan.credits} Credit{plan.credits > 1 ? 's' : ''}</CardTitle>
                <CardDescription>{plan.description}</CardDescription>
              </CardHeader>
              
              <CardContent className="text-center">
                <div className="mb-6">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-gray-500 ml-1">USD</span>
                </div>
                
                <div className="space-y-3 mb-6">
                  <div className="flex items-center justify-center text-sm text-gray-600">
                    <span>✓ {plan.credits} AI upscaling credit{plan.credits > 1 ? 's' : ''}</span>
                  </div>
                  <div className="flex items-center justify-center text-sm text-gray-600">
                    <span>✓ High-quality 4x upscaling</span>
                  </div>
                  <div className="flex items-center justify-center text-sm text-gray-600">
                    <span>✓ Instant download</span>
                  </div>
                </div>
                
                <Button 
                  onClick={() => handlePurchase(plan.priceId!, plan.credits)}
                  className={`w-full ${plan.popular ? 'bg-blue-600 hover:bg-blue-700' : ''}`}
                  size="lg"
                >
                  Buy {plan.credits} Credit{plan.credits > 1 ? 's' : ''}
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>
      
      <div className="text-center mt-8 text-sm text-gray-500">
        <p>Secure payment powered by Paddle • 30-day money-back guarantee</p>
      </div>
    </div>
  );
}