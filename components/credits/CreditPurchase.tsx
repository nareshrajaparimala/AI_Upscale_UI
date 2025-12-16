"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/components/ui/use-toast";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Zap, Star, Crown, QrCode, Clock, CheckCircle, X, Plus, Minus, CreditCard, User, Mail, MapPin } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";

interface CreditPack {
  id: string;
  credits: number;
  price: string;
  amount: number;
  originalPrice?: string;
  popular?: boolean;
  bestValue?: boolean;
  savings?: string;
  color: string;
  pricePerCredit: number;
}

interface PaymentData {
  paymentId: string;
  qrCode: string;
  paymentUrl: string;
  expiresAt: string;
  credits: number;
  amount: number;
}

interface PaymentForm {
  name: string;
  email: string;
  address: string;
  city: string;
  zipCode: string;
  country: string;
}

const creditPacks: CreditPack[] = [
  {
    id: "starter",
    credits: 1,
    price: "$2.99",
    amount: 2.99,
    originalPrice: "$9.99",
    savings: "Save 70%",
    color: "from-primary to-accent",
    pricePerCredit: 2.99
  },
  {
    id: "basic",
    credits: 3,
    price: "$7.99",
    amount: 7.99,
    originalPrice: "$29.99",
    popular: true,
    savings: "Save 73%",
    color: "from-accent to-secondary",
    pricePerCredit: 2.66
  },
  {
    id: "standard",
    credits: 5,
    price: "$11.99",
    amount: 11.99,
    originalPrice: "$49.99",
    savings: "Save 76%",
    color: "from-secondary to-primary",
    pricePerCredit: 2.40
  },
  {
    id: "premium",
    credits: 10,
    price: "$19.99",
    amount: 19.99,
    originalPrice: "$99.99",
    bestValue: true,
    savings: "Save 80%",
    color: "from-primary to-secondary",
    pricePerCredit: 2.00
  },
  {
    id: "pro",
    credits: 25,
    price: "$39.99",
    amount: 39.99,
    originalPrice: "$249.99",
    savings: "Save 84%",
    color: "from-accent to-primary",
    pricePerCredit: 1.60
  },
  {
    id: "enterprise",
    credits: 50,
    price: "$69.99",
    amount: 69.99,
    originalPrice: "$499.99",
    savings: "Save 86%",
    color: "from-secondary to-accent",
    pricePerCredit: 1.40
  },
];

export default function CreditPurchase() {
  const [isLoading, setIsLoading] = useState<string | null>(null);
  const [paymentData, setPaymentData] = useState<PaymentData | null>(null);
  const [timeLeft, setTimeLeft] = useState<number>(0);
  const [paymentStatus, setPaymentStatus] = useState<'pending' | 'completed' | 'expired'>('pending');
  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const [selectedPack, setSelectedPack] = useState<CreditPack | null>(null);
  const [customCredits, setCustomCredits] = useState(1);
  const [showCustom, setShowCustom] = useState(false);
  const [paymentForm, setPaymentForm] = useState<PaymentForm>({
    name: '',
    email: '',
    address: '',
    city: '',
    zipCode: '',
    country: ''
  });
  const { toast } = useToast();

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (paymentData && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            setPaymentStatus('expired');
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    
    return () => clearInterval(interval);
  }, [paymentData, timeLeft]);

  // Disabled automatic polling - using manual "Mark as Paid" button instead

  const handlePurchase = (pack: CreditPack) => {
    console.log('Purchase button clicked for pack:', pack.id);
    setSelectedPack(pack);
    setShowPaymentForm(true);
    setIsLoading(null);
  };

  const handleCustomPurchase = () => {
    const customPack: CreditPack = {
      id: 'custom',
      credits: customCredits,
      price: `$${(customCredits * 2.99).toFixed(2)}`,
      amount: customCredits * 2.99,
      color: 'from-primary to-accent',
      pricePerCredit: 2.99
    };
    setSelectedPack(customPack);
    setShowPaymentForm(true);
  };

  const processPayment = async () => {
    if (!selectedPack) return;
    
    setIsLoading('processing');
    
    try {
      const response = await fetch('/api/payment/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          credits: selectedPack.credits, 
          amount: selectedPack.amount,
          paymentDetails: paymentForm
        })
      });
      
      if (!response.ok) {
        throw new Error('Failed to create payment');
      }
      
      const data = await response.json();
      setPaymentData(data);
      setTimeLeft(5 * 60);
      setPaymentStatus('pending');
      setShowPaymentForm(false);
      
    } catch (error) {
      toast({
        title: "Payment Creation Failed",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
        duration: 5000,
      });
    } finally {
      setIsLoading(null);
    }
  };

  const closePaymentDialog = () => {
    setPaymentData(null);
    setPaymentStatus('pending');
    setTimeLeft(0);
  };

  const markAsPaid = async () => {
    if (!paymentData) return;
    
    try {
      const response = await fetch('/api/credits/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ credits: paymentData.credits })
      });
      
      if (response.ok) {
        setPaymentStatus('completed');
        toast({
          title: "Payment Successful!",
          description: `${paymentData.credits} credits have been added to your account.`,
          duration: 5000,
        });
        setTimeout(() => window.location.reload(), 1000);
      } else {
        throw new Error('Failed to add credits');
      }
    } catch (error) {
      console.error('Credit addition error:', error);
      toast({
        title: "Error",
        description: "Failed to add credits. Please try again.",
        variant: "destructive",
        duration: 5000,
      });
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <>
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <h1 className="mobile-heading font-bold bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
              Purchase Credits
            </h1>
            <p className="mobile-text text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Choose from our flexible credit packages or customize your own. 
              Each credit allows you to enhance one image with AI technology.
            </p>
          </motion.div>
        </div>

        {/* Custom Credit Selector */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-6 max-w-md mx-auto"
        >
          <div className="text-center space-y-4">
            <h3 className="text-lg font-semibold text-foreground">Custom Amount</h3>
            <div className="flex items-center justify-center gap-4">
              <Button
                variant="outline"
                size="icon"
                onClick={() => setCustomCredits(Math.max(1, customCredits - 1))}
                disabled={customCredits <= 1}
              >
                <Minus className="w-4 h-4" />
              </Button>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">{customCredits}</div>
                <div className="text-xs text-muted-foreground">Credits</div>
              </div>
              <Button
                variant="outline"
                size="icon"
                onClick={() => setCustomCredits(Math.min(100, customCredits + 1))}
                disabled={customCredits >= 100}
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>
            <div className="text-center">
              <div className="text-xl font-bold">${(customCredits * 2.99).toFixed(2)}</div>
              <div className="text-sm text-muted-foreground">${2.99} per credit</div>
            </div>
            <Button onClick={handleCustomPurchase} className="w-full btn-gradient">
              <CreditCard className="w-4 h-4 mr-2" />
              Buy {customCredits} Credit{customCredits > 1 ? 's' : ''}
            </Button>
          </div>
        </motion.div>
        
        {/* Credit Packs Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
          {creditPacks.map((pack, index) => (
            <motion.div
              key={pack.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.1 }}
              whileHover={{ y: -8 }}
              className="relative"
            >
              <Card className={`h-full feature-card transition-all duration-300 hover:shadow-2xl ${
                pack.popular ? "border-primary shadow-lg" : ""
              } ${
                pack.bestValue ? "border-secondary shadow-xl" : ""
              }`}>
                {pack.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-primary to-accent text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                    <Star className="w-3 h-3 mr-1 inline" />
                    Most Popular
                  </div>
                )}
                
                {pack.bestValue && (
                  <div className="absolute -top-3 right-4 bg-gradient-to-r from-secondary to-accent text-white px-3 py-2 rounded-full text-sm font-semibold shadow-lg">
                    <Crown className="w-3 h-3 mr-1 inline" />
                    Best Value
                  </div>
                )}
                
                {pack.savings && (
                  <div className="absolute -top-2 -left-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white text-xs font-bold px-2 py-1 rounded-full transform -rotate-12 shadow-md">
                    {pack.savings}
                  </div>
                )}
                
                <CardHeader className="text-center pb-4">
                  <div className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br ${pack.color} p-0.5 mb-4`}>
                    <div className="w-full h-full rounded-2xl bg-background flex items-center justify-center">
                      <Zap className="w-8 h-8 text-primary" />
                    </div>
                  </div>
                  <CardTitle className="text-xl sm:text-2xl font-bold">
                    {pack.credits} Credit{pack.credits > 1 ? 's' : ''}
                  </CardTitle>
                  <div className="space-y-2">
                    <div className="flex items-center justify-center gap-2">
                      {pack.originalPrice && (
                        <span className="text-base text-muted-foreground line-through">
                          {pack.originalPrice}
                        </span>
                      )}
                      <span className={`text-2xl sm:text-3xl font-extrabold bg-gradient-to-r ${pack.color} bg-clip-text text-transparent`}>
                        {pack.price}
                      </span>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      ${pack.pricePerCredit.toFixed(2)} per credit
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="pt-0 space-y-4">
                  <div className="text-center">
                    <Badge variant="outline" className="text-xs">
                      {pack.credits === 1 ? 'Perfect for testing' : 
                       pack.credits <= 5 ? 'Great for personal use' :
                       pack.credits <= 25 ? 'Ideal for professionals' : 'Best for businesses'}
                    </Badge>
                  </div>
                  
                  <Button
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      handlePurchase(pack);
                    }}
                    disabled={isLoading === pack.id}
                    className={`w-full font-semibold transition-all duration-200 relative z-10 ${
                      pack.popular || pack.bestValue
                        ? "btn-gradient"
                        : "hover:bg-primary/10"
                    }`}
                    size="lg"
                  >
                    {isLoading === pack.id ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          className="mr-2"
                        >
                          <Zap className="w-4 h-4" />
                        </motion.div>
                        Processing...
                      </>
                    ) : (
                      <>
                        <CreditCard className="w-4 h-4 mr-2" />
                        Purchase Now
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Payment Form Dialog */}
      <Dialog open={showPaymentForm} onOpenChange={setShowPaymentForm}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-center">
              Payment Details
            </DialogTitle>
          </DialogHeader>
          
          <div className="space-y-6">
            {selectedPack && (
              <div className="text-center p-4 bg-muted/30 rounded-lg">
                <div className="text-lg font-semibold">
                  {selectedPack.credits} Credit{selectedPack.credits > 1 ? 's' : ''}
                </div>
                <div className="text-2xl font-bold text-primary">
                  {selectedPack.price}
                </div>
              </div>
            )}
            
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    value={paymentForm.name}
                    onChange={(e) => setPaymentForm({...paymentForm, name: e.target.value})}
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={paymentForm.email}
                    onChange={(e) => setPaymentForm({...paymentForm, email: e.target.value})}
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              
              <div>
                <Label htmlFor="address">Address</Label>
                <Input
                  id="address"
                  value={paymentForm.address}
                  onChange={(e) => setPaymentForm({...paymentForm, address: e.target.value})}
                  placeholder="123 Main Street"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="city">City</Label>
                  <Input
                    id="city"
                    value={paymentForm.city}
                    onChange={(e) => setPaymentForm({...paymentForm, city: e.target.value})}
                    placeholder="New York"
                  />
                </div>
                <div>
                  <Label htmlFor="zipCode">ZIP Code</Label>
                  <Input
                    id="zipCode"
                    value={paymentForm.zipCode}
                    onChange={(e) => setPaymentForm({...paymentForm, zipCode: e.target.value})}
                    placeholder="10001"
                  />
                </div>
              </div>
              
              <div>
                <Label htmlFor="country">Country</Label>
                <Input
                  id="country"
                  value={paymentForm.country}
                  onChange={(e) => setPaymentForm({...paymentForm, country: e.target.value})}
                  placeholder="United States"
                />
              </div>
            </div>
            
            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={() => setShowPaymentForm(false)}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                onClick={processPayment}
                disabled={isLoading === 'processing' || !paymentForm.name || !paymentForm.email}
                className="flex-1 btn-gradient"
              >
                {isLoading === 'processing' ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="mr-2"
                    >
                      <Zap className="w-4 h-4" />
                    </motion.div>
                    Processing...
                  </>
                ) : (
                  <>
                    <QrCode className="w-4 h-4 mr-2" />
                    Generate QR Code
                  </>
                )}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={!!paymentData} onOpenChange={closePaymentDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-center">
              {paymentStatus === 'completed' ? 'Payment Successful!' : 
               paymentStatus === 'expired' ? 'Payment Expired' : 'Scan QR Code to Pay'}
            </DialogTitle>
          </DialogHeader>
          
          <div className="space-y-6">
            <AnimatePresence mode="wait">
              {paymentStatus === 'pending' && paymentData && (
                <motion.div
                  key="pending"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="text-center space-y-4"
                >
                  <div className="relative mx-auto w-64 h-64 bg-white p-4 rounded-2xl shadow-lg">
                    <Image
                      src={paymentData.qrCode}
                      alt="Payment QR Code"
                      width={256}
                      height={256}
                      className="w-full h-full"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">
                      Scan with your mobile payment app
                    </p>
                    <div className="flex items-center justify-center gap-2 text-orange-500">
                      <Clock className="w-4 h-4" />
                      <span className="font-mono text-lg">{formatTime(timeLeft)}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {paymentData.credits} credits • {paymentData.amount} USD
                    </p>
                  </div>
                  
                  <Button 
                    onClick={markAsPaid}
                    className="w-full btn-gradient"
                    size="lg"
                  >
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Mark as Paid
                  </Button>
                </motion.div>
              )}
              
              {paymentStatus === 'completed' && (
                <motion.div
                  key="completed"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center space-y-4"
                >
                  <div className="w-16 h-16 mx-auto bg-green-100 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-8 h-8 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-green-600">Payment Successful!</h3>
                    <p className="text-sm text-muted-foreground">
                      {paymentData?.credits} credits have been added to your account
                    </p>
                  </div>
                  <Button onClick={closePaymentDialog} className="w-full">
                    Continue
                  </Button>
                </motion.div>
              )}
              
              {paymentStatus === 'expired' && (
                <motion.div
                  key="expired"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center space-y-4"
                >
                  <div className="w-16 h-16 mx-auto bg-red-100 rounded-full flex items-center justify-center">
                    <X className="w-8 h-8 text-red-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-red-600">Payment Expired</h3>
                    <p className="text-sm text-muted-foreground">
                      The payment window has expired. Please try again.
                    </p>
                  </div>
                  <Button onClick={closePaymentDialog} variant="outline" className="w-full">
                    Try Again
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}