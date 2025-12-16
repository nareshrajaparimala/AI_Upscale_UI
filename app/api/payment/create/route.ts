import { NextRequest, NextResponse } from 'next/server'
import { createServerComponentClient } from '@supabase/auth-helpers-nextjs'
import { cookies } from 'next/headers'
import { v4 as uuidv4 } from 'uuid'
import QRCode from 'qrcode'
import { addPayment, updatePayment } from '@/lib/payment-store'

export async function POST(request: NextRequest) {
  try {
    const { credits, amount } = await request.json()
    
    const supabase = createServerComponentClient({ cookies })
    const { data: { user } } = await supabase.auth.getUser()
    
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const paymentId = uuidv4()
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000)

    // Store payment in global store
    addPayment(paymentId, {
      id: paymentId,
      user_id: user.id,
      credits: credits,
      amount: amount,
      status: 'pending',
      expires_at: expiresAt.toISOString(),
      created_at: new Date().toISOString()
    })

    const paymentUrl = `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/payment/${paymentId}?demo=true`
    const qrCodeDataUrl = await QRCode.toDataURL(paymentUrl, {
      width: 256,
      margin: 2,
      color: {
        dark: '#6366F1',
        light: '#FFFFFF'
      }
    })
    
    // Auto-complete payment after 10 seconds for demo
    setTimeout(() => {
      updatePayment(paymentId, { status: 'completed' })
    }, 10000)

    return NextResponse.json({
      paymentId,
      qrCode: qrCodeDataUrl,
      paymentUrl,
      expiresAt: expiresAt.toISOString(),
      credits,
      amount
    })

  } catch (error) {
    console.error('Payment creation error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

