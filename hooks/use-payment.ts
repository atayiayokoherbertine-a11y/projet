import { useState, useCallback } from "react"

interface PaymentData {
  orderId: string
  amount: number
  method: "card" | "yas" | "moov" | "delivery"
  cardData?: {
    cardName: string
    cardNumber: string
    expiry: string
    cvv: string
  }
  mobileData?: {
    phoneNumber: string
  }
  email: string
  firstName: string
  lastName: string
}

interface PaymentResponse {
  success: boolean
  transactionId?: string
  message: string
  paymentMethod?: string
  amountPaid?: number
}

export function usePayment() {
  const [isProcessing, setIsProcessing] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<PaymentResponse | null>(null)

  const processPayment = useCallback(async (paymentData: PaymentData): Promise<PaymentResponse | null> => {
    setIsProcessing(true)
    setError(null)
    setSuccess(null)

    try {
      const response = await fetch("/api/payments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(paymentData),
      })

      const data: PaymentResponse = await response.json()

      if (!response.ok) {
        setError(data.message || "Erreur lors du traitement du paiement")
        return null
      }

      setSuccess(data)
      return data
    } catch (err) {
      const message = err instanceof Error ? err.message : "Erreur serveur"
      setError(message)
      return null
    } finally {
      setIsProcessing(false)
    }
  }, [])

  const clearMessages = useCallback(() => {
    setError(null)
    setSuccess(null)
  }, [])

  return {
    isProcessing,
    error,
    success,
    processPayment,
    clearMessages,
  }
}
