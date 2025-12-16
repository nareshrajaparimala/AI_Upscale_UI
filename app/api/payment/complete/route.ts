import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { getPayment, updatePayment } from '@/lib/payment-store'

export async function POST(request: NextRequest) {
  try {
    const { paymentId } = await request.json()
    
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!,
      { auth: { persistSession: false } }
    )

    const payment = getPayment(paymentId)

    if (!payment || payment.status !== 'pending') {
      return NextResponse.json({ error: 'Payment not found or already processed' }, { status: 404 })
    }

    if (new Date() > new Date(payment.expires_at)) {
      return NextResponse.json({ error: 'Payment expired' }, { status: 400 })
    }

    // Mark payment as completed
    updatePayment(paymentId, { status: 'completed' })

    // Add credits to user account
    const { data: existingCredits } = await supabase
      .from('credits')
      .select('credits')
      .eq('user_id', payment.user_id)
      .single()

    const newCredits = (existingCredits?.credits || 0) + payment.credits

    const { error: creditsError } = await supabase
      .from('credits')
      .upsert({
        user_id: payment.user_id,
        credits: newCredits
      })

    if (creditsError) {
      console.error('Credits error:', creditsError)
      return NextResponse.json({ error: 'Failed to add credits' }, { status: 500 })
    }

    return NextResponse.json({ 
      success: true, 
      credits: payment.credits,
      totalCredits: newCredits 
    })

  } catch (error) {
    console.error('Payment completion error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}