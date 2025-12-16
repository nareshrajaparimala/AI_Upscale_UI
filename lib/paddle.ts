import { initializePaddle, Paddle } from '@paddle/paddle-js'

let paddleInstance: Paddle | null = null

export const getPaddleInstance = async (): Promise<Paddle> => {
  if (paddleInstance) {
    return paddleInstance
  }

  const clientToken = process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN
  if (!clientToken) {
    throw new Error('Missing NEXT_PUBLIC_PADDLE_CLIENT_TOKEN environment variable')
  }

  paddleInstance = await initializePaddle({
    token: clientToken,
    environment: (process.env.NEXT_PUBLIC_PADDLE_ENVIRONMENT || 'sandbox') as 'production' | 'sandbox',
  })

  return paddleInstance
}

export const paddleConfig = {
  clientToken: process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN,
  environment: process.env.NEXT_PUBLIC_PADDLE_ENVIRONMENT || 'sandbox',
  vendorId: process.env.NEXT_PUBLIC_PADDLE_VENDOR_ID,
  apiKey: process.env.PADDLE_API_KEY, // Server-side API key
  // Product and price IDs
  productIds: {
    oneCredit: process.env.NEXT_PUBLIC_PADDLE_PRODUCT_ONE_CREDIT,
    threeCredits: process.env.NEXT_PUBLIC_PADDLE_PRODUCT_THREE_CREDITS,
    fiveCredits: process.env.NEXT_PUBLIC_PADDLE_PRODUCT_FIVE_CREDITS,
  },
  priceIds: {
    oneCredit: process.env.NEXT_PUBLIC_PADDLE_PRICE_ONE_CREDIT,
    threeCredits: process.env.NEXT_PUBLIC_PADDLE_PRICE_THREE_CREDITS,
    fiveCredits: process.env.NEXT_PUBLIC_PADDLE_PRICE_FIVE_CREDITS,
  },
}
