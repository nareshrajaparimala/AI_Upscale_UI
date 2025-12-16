"use client"

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { CheckCircle, X, Loader2 } from 'lucide-react'
import { motion } from 'motion/react'

export default function PaymentPage() {
  const params = useParams()
  const router = useRouter()
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading')
  const [message, setMessage] = useState('')

  useEffect(() => {
    const completePayment = async () => {
      try {
        const response = await fetch('/api/payment/complete', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ paymentId: params.id })
        })

        const result = await response.json()

        if (response.ok && result.success) {
          setStatus('success')
          setMessage(`Payment successful! ${result.credits} credits have been added to your account.`)
        } else {
          setStatus('error')
          setMessage(result.error || 'Payment failed. Please try again.')
        }
      } catch (error) {
        setStatus('error')
        setMessage('An error occurred while processing your payment.')
      }
    }

    if (params.id) {
      completePayment()
    }
  }, [params.id])

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-muted/10 to-background p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">
              {status === 'loading' && 'Processing Payment...'}
              {status === 'success' && 'Payment Successful!'}
              {status === 'error' && 'Payment Failed'}
            </CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-6">
            {status === 'loading' && (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="flex justify-center"
              >
                <Loader2 className="w-12 h-12 text-primary" />
              </motion.div>
            )}

            {status === 'success' && (
              <div className="space-y-4">
                <div className="w-16 h-16 mx-auto bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                <p className="text-muted-foreground">{message}</p>
                <Button 
                  onClick={() => router.push('/overview')} 
                  className="w-full"
                >
                  Continue to Dashboard
                </Button>
              </div>
            )}

            {status === 'error' && (
              <div className="space-y-4">
                <div className="w-16 h-16 mx-auto bg-red-100 rounded-full flex items-center justify-center">
                  <X className="w-8 h-8 text-red-600" />
                </div>
                <p className="text-muted-foreground">{message}</p>
                <div className="space-y-2">
                  <Button 
                    onClick={() => router.push('/credits')} 
                    className="w-full"
                  >
                    Try Again
                  </Button>
                  <Button 
                    onClick={() => router.push('/overview')} 
                    variant="outline"
                    className="w-full"
                  >
                    Back to Dashboard
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}