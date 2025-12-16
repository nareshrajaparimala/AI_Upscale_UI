import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!supabaseUrl || !supabaseServiceRoleKey) {
  throw new Error('Missing Supabase credentials')
}

const supabase = createClient(supabaseUrl, supabaseServiceRoleKey)

/**
 * Map price ID to credit amount
 */
export function getPriceIdToCreditMap(): Record<string, number> {
  return {
    [process.env.NEXT_PUBLIC_PADDLE_PRICE_ONE_CREDIT || '']: 1,
    [process.env.NEXT_PUBLIC_PADDLE_PRICE_THREE_CREDITS || '']: 3,
    [process.env.NEXT_PUBLIC_PADDLE_PRICE_FIVE_CREDITS || '']: 5,
  }
}

/**
 * Get credits amount from price ID
 */
export function getCreditsFromPriceId(priceId: string): number {
  const map = getPriceIdToCreditMap()
  return map[priceId] || 0
}

/**
 * Update user credits in database
 */
export async function updateUserCredits(
  userId: string,
  creditAmount: number,
  transactionId?: string
) {
  try {
    // Get current credits
    const { data: user, error: fetchError } = await supabase
      .from('users')
      .select('credits')
      .eq('id', userId)
      .single()

    if (fetchError) throw fetchError

    const currentCredits = user?.credits || 0
    const newCredits = currentCredits + creditAmount

    // Update credits
    const { error: updateError } = await supabase
      .from('users')
      .update({
        credits: newCredits,
        updated_at: new Date().toISOString(),
      })
      .eq('id', userId)

    if (updateError) throw updateError

    // Log transaction if ID provided
    if (transactionId) {
      const { error: logError } = await supabase
        .from('paddle_transactions')
        .insert({
          user_id: userId,
          paddle_transaction_id: transactionId,
          status: 'completed',
          credits_added: creditAmount,
          created_at: new Date().toISOString(),
        })

      if (logError) {
        console.error('Error logging transaction:', logError)
      }
    }

    return {
      success: true,
      previousCredits: currentCredits,
      newCredits: newCredits,
      creditAdded: creditAmount,
    }
  } catch (error) {
    console.error('Error updating user credits:', error)
    throw error
  }
}

/**
 * Store paddle customer ID for a user
 */
export async function storePaddleCustomerId(
  userId: string,
  customerId: string,
  email?: string
) {
  try {
    const { error } = await supabase
      .from('users')
      .update({
        paddle_customer_id: customerId,
        paddle_customer_email: email,
        updated_at: new Date().toISOString(),
      })
      .eq('id', userId)

    if (error) throw error

    return { success: true }
  } catch (error) {
    console.error('Error storing paddle customer ID:', error)
    throw error
  }
}

/**
 * Get user by paddle customer ID
 */
export async function getUserByPaddleCustomerId(customerId: string) {
  try {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('paddle_customer_id', customerId)
      .single()

    if (error && error.code !== 'PGRST116') throw error

    return data
  } catch (error) {
    console.error('Error getting user by paddle customer ID:', error)
    throw error
  }
}

/**
 * Create subscription record
 */
export async function createSubscriptionRecord(
  userId: string,
  customerId: string,
  subscriptionId: string,
  status: string
) {
  try {
    const { error } = await supabase
      .from('paddle_subscriptions')
      .insert({
        user_id: userId,
        paddle_customer_id: customerId,
        paddle_subscription_id: subscriptionId,
        status: status,
        created_at: new Date().toISOString(),
      })

    if (error) throw error

    return { success: true }
  } catch (error) {
    console.error('Error creating subscription record:', error)
    throw error
  }
}

/**
 * Update subscription status
 */
export async function updateSubscriptionStatus(
  subscriptionId: string,
  status: string
) {
  try {
    const { error } = await supabase
      .from('paddle_subscriptions')
      .update({
        status: status,
        updated_at: new Date().toISOString(),
      })
      .eq('paddle_subscription_id', subscriptionId)

    if (error) throw error

    return { success: true }
  } catch (error) {
    console.error('Error updating subscription status:', error)
    throw error
  }
}

/**
 * Get subscription by ID
 */
export async function getSubscription(subscriptionId: string) {
  try {
    const { data, error } = await supabase
      .from('paddle_subscriptions')
      .select('*')
      .eq('paddle_subscription_id', subscriptionId)
      .single()

    if (error && error.code !== 'PGRST116') throw error

    return data
  } catch (error) {
    console.error('Error getting subscription:', error)
    throw error
  }
}

/**
 * Log transaction for debugging/audit
 */
export async function logPaddleTransaction(
  userId: string,
  customerId: string,
  transactionId: string,
  status: string,
  creditsAdded: number,
  amount?: number,
  currency?: string,
  items?: any
) {
  try {
    const { error } = await supabase
      .from('paddle_transactions')
      .insert({
        user_id: userId,
        paddle_customer_id: customerId,
        paddle_transaction_id: transactionId,
        status: status,
        credits_added: creditsAdded,
        amount: amount,
        currency: currency,
        items: items,
        created_at: new Date().toISOString(),
      })

    if (error) throw error

    return { success: true }
  } catch (error) {
    console.error('Error logging transaction:', error)
    throw error
  }
}

/**
 * Verify webhook signature (stub - implement with crypto)
 */
export function verifyWebhookSignature(
  payload: string,
  signature: string,
  secret: string
): boolean {
  // TODO: Implement proper HMAC SHA256 verification
  // This is a placeholder that always returns true
  // For production, use Paddle's official SDK signature verification
  return true
}
