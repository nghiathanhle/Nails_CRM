import { useState } from 'react'
import { supabase } from '@/supabase/client'
import { getStripe } from '@/lib/stripe'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useAuthStore } from '@/store/auth-store'
import { Navigate } from 'react-router-dom'

const plans = [
  {
    name: 'Starter',
    price: '$10/month',
    priceId: 'price_starter_plan', // Replace with your actual price ID
    features: ['5 Technicians', 'Basic Reporting', 'Email Support'],
  },
  {
    name: 'Pro',
    price: '$25/month',
    priceId: 'price_pro_plan', // Replace with your actual price ID
    features: ['Unlimited Technicians', 'Advanced Reporting', 'Priority Support'],
  },
]

export default function PricingPage() {
  const { session } = useAuthStore()
  const [loading, setLoading] = useState(false)

  const handleCheckout = async (priceId: string) => {
    if (!session) {
      // Should not happen if page is protected, but as a safeguard
      return
    }

    setLoading(true)
    try {
      const { data, error } = await supabase.functions.invoke('stripe-checkout', {
        body: { priceId },
      })
      if (error) throw error

      const stripe = await getStripe()
      if (!stripe) throw new Error('Stripe.js not loaded')

      await stripe.redirectToCheckout({ sessionId: data.sessionId })
    } catch (error: any) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  if (!session) {
    return <Navigate to="/auth/sign-in" />
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      <h1 className="text-3xl font-bold mb-8">Choose your plan</h1>
      <div className="grid md:grid-cols-2 gap-8">
        {plans.map((plan) => (
          <Card key={plan.name} className="w-full max-w-sm">
            <CardHeader>
              <CardTitle>{plan.name}</CardTitle>
              <CardDescription>{plan.price}</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center">
                    <svg
                      className="w-4 h-4 mr-2 text-green-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
              <Button
                onClick={() => handleCheckout(plan.priceId)}
                className="w-full mt-6"
                disabled={loading}
              >
                {loading ? 'Redirecting...' : 'Subscribe'}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}