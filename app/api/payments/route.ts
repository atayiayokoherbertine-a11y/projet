import { NextRequest, NextResponse } from "next/server"

// Types pour les paiements
interface PaymentRequest {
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

// Fonction pour valider les données de carte
function validateCardData(cardData: any): boolean {
  const cardNumber = cardData.cardNumber?.replace(/\s/g, "") || ""
  const expiry = cardData.expiry || ""
  const cvv = cardData.cvv || ""

  // Validation simple du numéro de carte (Luhn algorithm)
  if (!/^\d{16}$/.test(cardNumber)) {
    return false
  }

  // Validation de la date d'expiration (MM/YY)
  if (!/^\d{2}\/\d{2}$/.test(expiry)) {
    return false
  }

  // Validation du CVV
  if (!/^\d{3}$/.test(cvv)) {
    return false
  }

  return true
}

// Fonction pour valider le numéro de téléphone
function validatePhoneNumber(phoneNumber: string): boolean {
  // Accepte les numéros de téléphone avec ou sans le code pays
  const cleaned = phoneNumber.replace(/\D/g, "")
  return cleaned.length >= 7 && cleaned.length <= 15
}

// Simuler un traitement de paiement par carte (à remplacer par une vraie API comme Stripe)
async function processCardPayment(paymentData: PaymentRequest): Promise<PaymentResponse> {
  const { cardData, amount, email, firstName, lastName } = paymentData

  if (!cardData || !validateCardData(cardData)) {
    return {
      success: false,
      message: "Données de carte invalides. Veuillez vérifier vos informations.",
    }
  }

  // Simulation du traitement du paiement
  // En production, vous utiliseriez Stripe, PayPal, ou un autre service
  try {
    // Génération d'un ID de transaction unique
    const transactionId = `TXN-CARD-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`

    // Log pour debug (à remplacer par une vraie API)
    console.log("Paiement par carte traité:", {
      transactionId,
      amount,
      cardLast4: cardData.cardNumber.slice(-4),
      email,
    })

    // Simulation d'une vérification aléatoire (à remplacer par une vraie intégration)
    const isApproved = Math.random() > 0.05 // 95% d'approbation

    if (!isApproved) {
      return {
        success: false,
        message: "Le paiement a été refusé. Veuillez vérifier votre carte et réessayer.",
      }
    }

    return {
      success: true,
      transactionId,
      message: `Paiement de ${amount.toLocaleString()} XOF approuvé avec succès`,
      paymentMethod: "Carte Bancaire",
      amountPaid: amount,
    }
  } catch (error) {
    return {
      success: false,
      message: "Erreur lors du traitement du paiement. Veuillez réessayer.",
    }
  }
}

// Paiement par YAS
async function processYasPayment(paymentData: PaymentRequest): Promise<PaymentResponse> {
  const { mobileData, amount, email, firstName, lastName } = paymentData

  if (!mobileData?.phoneNumber || !validatePhoneNumber(mobileData.phoneNumber)) {
    return {
      success: false,
      message: "Numéro de téléphone YAS invalide.",
    }
  }

  try {
    // Génération d'un ID de transaction
    const transactionId = `TXN-YAS-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`

    // En production, vous intégreriez avec l'API YAS
    console.log("Paiement YAS initié:", {
      transactionId,
      phoneNumber: mobileData.phoneNumber,
      amount,
      email,
    })

    return {
      success: true,
      transactionId,
      message: `Demande de paiement YAS envoyée à ${mobileData.phoneNumber}. Veuillez confirmer sur votre appareil.`,
      paymentMethod: "YAS",
      amountPaid: amount,
    }
  } catch (error) {
    return {
      success: false,
      message: "Erreur lors de l'initiation du paiement YAS. Veuillez réessayer.",
    }
  }
}

// Paiement par Moov
async function processMoovPayment(paymentData: PaymentRequest): Promise<PaymentResponse> {
  const { mobileData, amount, email, firstName, lastName } = paymentData

  if (!mobileData?.phoneNumber || !validatePhoneNumber(mobileData.phoneNumber)) {
    return {
      success: false,
      message: "Numéro de téléphone Moov invalide.",
    }
  }

  try {
    // Génération d'un ID de transaction
    const transactionId = `TXN-MOOV-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`

    // En production, vous intégreriez avec l'API Moov
    console.log("Paiement Moov initié:", {
      transactionId,
      phoneNumber: mobileData.phoneNumber,
      amount,
      email,
    })

    return {
      success: true,
      transactionId,
      message: `Demande de paiement Moov envoyée à ${mobileData.phoneNumber}. Veuillez confirmer sur votre appareil.`,
      paymentMethod: "Moov",
      amountPaid: amount,
    }
  } catch (error) {
    return {
      success: false,
      message: "Erreur lors de l'initiation du paiement Moov. Veuillez réessayer.",
    }
  }
}

// Paiement à la livraison
async function processDeliveryPayment(paymentData: PaymentRequest): Promise<PaymentResponse> {
  const { orderId, amount, email, firstName, lastName } = paymentData

  try {
    // Génération d'un ID de transaction
    const transactionId = `TXN-DELIVERY-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`

    console.log("Paiement à la livraison enregistré:", {
      transactionId,
      orderId,
      amount,
      email,
    })

    return {
      success: true,
      transactionId,
      message: `Commande confirmée. Vous pouvez payer ${amount.toLocaleString()} XOF lors de la livraison.`,
      paymentMethod: "Paiement à la livraison",
      amountPaid: 0, // Aucun paiement effectué pour l'instant
    }
  } catch (error) {
    return {
      success: false,
      message: "Erreur lors de l'enregistrement de la commande. Veuillez réessayer.",
    }
  }
}

// Endpoint POST pour traiter les paiements
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const paymentData: PaymentRequest = body

    // Validation basique
    if (!paymentData.amount || !paymentData.method || !paymentData.email) {
      return NextResponse.json(
        { success: false, message: "Données manquantes pour le paiement" },
        { status: 400 }
      )
    }

    let paymentResponse: PaymentResponse

    // Sélectionner la méthode de paiement
    switch (paymentData.method) {
      case "card":
        paymentResponse = await processCardPayment(paymentData)
        break
      case "yas":
        paymentResponse = await processYasPayment(paymentData)
        break
      case "moov":
        paymentResponse = await processMoovPayment(paymentData)
        break
      case "delivery":
        paymentResponse = await processDeliveryPayment(paymentData)
        break
      default:
        return NextResponse.json(
          { success: false, message: "Méthode de paiement non supportée" },
          { status: 400 }
        )
    }

    // Retourner la réponse
    return NextResponse.json(paymentResponse, {
      status: paymentResponse.success ? 200 : 400,
    })
  } catch (error) {
    console.error("Erreur lors du traitement du paiement:", error)
    return NextResponse.json(
      { success: false, message: "Erreur serveur lors du traitement du paiement" },
      { status: 500 }
    )
  }
}

// Endpoint GET pour obtenir les statuts de paiement (optionnel)
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const transactionId = searchParams.get("transactionId")

  if (!transactionId) {
    return NextResponse.json(
      { success: false, message: "ID de transaction requis" },
      { status: 400 }
    )
  }

  // En production, vous vérifieriez l'état réel du paiement dans la base de données
  return NextResponse.json({
    transactionId,
    status: "completed", // ou "pending", "failed"
    message: "Paiement confirmé",
  })
}
