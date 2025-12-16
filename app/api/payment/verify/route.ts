import { NextRequest, NextResponse } from 'next/server'
import { createServerComponentClient } from '@supabase/auth-helpers-nextjs'
import { cookies } from 'next/headers'
import { getPayment, updatePayment } from '@/lib/payment-store'

export async function POST(request: NextRequest) {
  try {
    const { paymentId } = await request.json()
    
    const supabase = createServerComponentClient({ cookies })
    const { data: { user } } = await supabase.auth.getUser()
    
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const payment = getPayment(paymentId)

    if (!payment || payment.user_id !== user.id) {
      return NextResponse.json({ error: 'Payment not found' }, { status: 404 })
    }

    if (new Date() > new Date(payment.expires_at)) {
      updatePayment(paymentId, { status: 'expired' })
      return NextResponse.json({ status: 'expired' })
    }

    if (payment.status === 'completed') {
      return NextResponse.json({ status: 'completed', credits: payment.credits })
    }

    return NextResponse.json({ status: payment.status })

  } catch (error) {
    console.error('Payment verification error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}