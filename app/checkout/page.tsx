"use client"

import type React from "react"

import { useState, useEffect } from "react"
import Link from "next/link"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ChevronLeft, Shield, Truck } from "lucide-react"
import { useCart, type CartItem } from "@/components/cart-context"

export default function CheckoutPage() {
  const [step, setStep] = useState<"shipping" | "payment" | "confirmation">("shipping")
  const [isProcessing, setIsProcessing] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)
  const [orderNumber, setOrderNumber] = useState<string | null>(null)
  const [isCartHydrated, setIsCartHydrated] = useState(false)
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
    country: "Togo",
  })
  const [paymentMethod, setPaymentMethod] = useState<"card" | "yas" | "moov" | "delivery">("card")
  const [cardData, setCardData] = useState({
    cardName: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
  })
  const [mobileData, setMobileData] = useState({
    phoneNumber: "",
  })

  const { items, cartTotal, clearCart } = useCart()

  // Wait for cart to be hydrated from localStorage
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsCartHydrated(true)
    }, 100) // Small delay to ensure localStorage is loaded
    return () => clearTimeout(timer)
  }, [])

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setStep("payment")
  }

  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsProcessing(true)
    setError(null)
    setSuccessMessage(null)

    try {
      // Validation des données de formulaire
      if (!formData.email || !formData.firstName || !formData.lastName || !formData.address || !formData.city) {
        throw new Error("Veuillez remplir tous les champs obligatoires")
      }

      if (!isCartHydrated) {
        throw new Error("Chargement du panier en cours...")
      }

      if (items.length === 0) {
        throw new Error("Votre panier est vide")
      }

      // Validation spécifique par méthode de paiement
      if (paymentMethod === "card") {
        if (!cardData.cardName || !cardData.cardNumber || !cardData.expiry || !cardData.cvv) {
          throw new Error("Veuillez remplir tous les détails de votre carte bancaire")
        }
      } else if (paymentMethod === "yas" || paymentMethod === "moov") {
        if (!mobileData.phoneNumber) {
          throw new Error("Veuillez entrer votre numéro de téléphone")
        }
      }

      // Générer un numéro de commande
      const generatedOrderNumber = `SE-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
      setOrderNumber(generatedOrderNumber)

      // Préparer les données de paiement
      const paymentRequest = {
        orderId: generatedOrderNumber,
        amount: total,
        method: paymentMethod,
        email: formData.email,
        firstName: formData.firstName,
        lastName: formData.lastName,
        cardData: paymentMethod === "card" ? cardData : undefined,
        mobileData: (paymentMethod === "yas" || paymentMethod === "moov") ? mobileData : undefined,
      }

      // Envoyer le paiement à l'API
      const paymentResponse = await fetch("/api/payments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(paymentRequest),
      })

      const paymentData = await paymentResponse.json()

      if (!paymentResponse.ok) {
        throw new Error(paymentData.message || "Erreur lors du traitement du paiement")
      }

      // Si le paiement est réussi, créer la commande
      const orderData = {
        user_id: 1, // TODO: Get from authentication
        order_number: generatedOrderNumber,
        total: total,
        status: 'confirmed',
        shipping_address: `${formData.firstName} ${formData.lastName}, ${formData.address}, ${formData.city}, ${formData.postalCode}, ${formData.country}`,
        payment_method: paymentMethod,
        transaction_id: paymentData.transactionId,
        estimated_delivery: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
        items: items.map((item: CartItem) => ({
          product_id: parseInt(item.id),
          quantity: item.quantity,
          price: item.price
        }))
      }

      // Sauvegarder la commande dans la base de données
      const orderResponse = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData),
      })

      if (!orderResponse.ok) {
        console.error('Erreur lors de la création de la commande:', orderResponse.status)
        // Même si la sauvegarde échoue, le paiement a réussi
      }

      // Succès
      setSuccessMessage(paymentData.message || "Paiement réussi! Votre commande a été confirmée.")
      clearCart()
      setStep("confirmation")
      
    } catch (error) {
      console.error('Erreur lors du paiement:', error)
      const errorMessage = error instanceof Error ? error.message : "Une erreur est survenue lors du paiement"
      setError(errorMessage)
      
      // Afficher l'erreur pendant 5 secondes
      setTimeout(() => setError(null), 5000)
    } finally {
      setIsProcessing(false)
    }
  }

  const subtotal = cartTotal
  const shipping = cartTotal > 50000 ? 0 : 5000 // Free shipping over 50,000 CFA
  const tax = Math.round(subtotal * 0.05) // 5% tax
  const total = subtotal + shipping + tax

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1 max-w-4xl mx-auto px-4 py-8 w-full">
        {/* Loading state */}
        {!isCartHydrated && (
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent mx-auto mb-4"></div>
              <p className="text-muted-foreground">Chargement de votre panier...</p>
            </div>
          </div>
        )}

        {/* Error and Success Messages */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-800">
            <p className="font-semibold">Erreur:</p>
            <p>{error}</p>
          </div>
        )}
        
        {successMessage && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg text-green-800">
            <p className="font-semibold">Succès:</p>
            <p>{successMessage}</p>
          </div>
        )}

        {/* Main content - only show when cart is hydrated */}
        {isCartHydrated && (
          <>
            {/* Empty cart message */}
            {items.length === 0 && (
              <div className="text-center py-12">
                <h2 className="text-2xl font-bold mb-4">Votre panier est vide</h2>
                <p className="text-muted-foreground mb-6">Ajoutez des produits à votre panier avant de continuer.</p>
                <Link href="/products">
                  <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
                    Voir les produits
                  </Button>
                </Link>
              </div>
            )}

            {/* Step Indicator - only show if cart has items */}
            {items.length > 0 && (
              <>
                <div className="mb-12">
          <div className="flex items-center justify-between">
            <div
              className={`flex flex-col items-center flex-1 ${step === "shipping" ? "text-accent" : "text-muted-foreground"}`}
            >
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg mb-2 ${
                  step === "shipping" ? "bg-accent text-accent-foreground" : "bg-muted"
                }`}
              >
                1
              </div>
              <span className="text-sm font-semibold">Adresse</span>
            </div>
            <div className="flex-1 h-1 bg-border mx-2 mt-6"></div>
            <div
              className={`flex flex-col items-center flex-1 ${step === "payment" ? "text-accent" : "text-muted-foreground"}`}
            >
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg mb-2 ${
                  step === "payment" ? "bg-accent text-accent-foreground" : "bg-muted"
                }`}
              >
                2
              </div>
              <span className="text-sm font-semibold">Paiement</span>
            </div>
            <div className="flex-1 h-1 bg-border mx-2 mt-6"></div>
            <div
              className={`flex flex-col items-center flex-1 ${step === "confirmation" ? "text-accent" : "text-muted-foreground"}`}
            >
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg mb-2 ${
                  step === "confirmation" ? "bg-accent text-accent-foreground" : "bg-muted"
                }`}
              >
                3
              </div>
              <span className="text-sm font-semibold">Confirmation</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Shipping Step */}
            {step === "shipping" && (
              <div className="bg-card border border-border rounded-lg p-8">
                <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
                  <Truck size={24} />
                  Adresse de livraison
                </h2>

                <form onSubmit={handleShippingSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      placeholder="Prénom"
                      value={formData.firstName}
                      onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                      required
                    />
                    <Input
                      placeholder="Nom"
                      value={formData.lastName}
                      onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                      required
                    />
                  </div>

                  <Input
                    type="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />

                  <Input
                    type="tel"
                    placeholder="Téléphone"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    required
                  />

                  <Input
                    placeholder="Adresse"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    required
                  />

                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      placeholder="Ville"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      required
                    />
                    <Input
                      placeholder="Code postal"
                      value={formData.postalCode}
                      onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                      required
                    />
                  </div>

                  <Input disabled value={formData.country} className="bg-muted" />

                  <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground mt-6">
                    Continuer vers le paiement
                  </Button>
                </form>
              </div>
            )}

            {/* Payment Step */}
            {step === "payment" && (
              <div className="bg-card border border-border rounded-lg p-8">
                <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
                  <Shield size={24} />
                  Méthode de paiement
                </h2>

                <form onSubmit={handlePaymentSubmit} className="space-y-6">
                  {/* Payment Method Options */}
                  <div className="space-y-3">
                    <label className="flex items-center p-4 border border-border rounded-lg cursor-pointer hover:bg-muted transition">
                      <input
                        type="radio"
                        value="card"
                        checked={paymentMethod === "card"}
                        onChange={(e) => setPaymentMethod(e.target.value as typeof paymentMethod)}
                        className="mr-3"
                      />
                      <span className="font-semibold">Carte Bancaire (Visa/Mastercard)</span>
                    </label>

                    <label className="flex items-center p-4 border border-border rounded-lg cursor-pointer hover:bg-muted transition">
                      <input
                        type="radio"
                        value="yas"
                        checked={paymentMethod === "yas"}
                        onChange={(e) => setPaymentMethod(e.target.value as typeof paymentMethod)}
                        className="mr-3"
                      />
                      <span className="font-semibold">YAS</span>
                    </label>

                    <label className="flex items-center p-4 border border-border rounded-lg cursor-pointer hover:bg-muted transition">
                      <input
                        type="radio"
                        value="moov"
                        checked={paymentMethod === "moov"}
                        onChange={(e) => setPaymentMethod(e.target.value as typeof paymentMethod)}
                        className="mr-3"
                      />
                      <span className="font-semibold">Moov</span>
                    </label>

                    <label className="flex items-center p-4 border border-border rounded-lg cursor-pointer hover:bg-muted transition">
                      <input
                        type="radio"
                        value="delivery"
                        checked={paymentMethod === "delivery"}
                        onChange={(e) => setPaymentMethod(e.target.value as typeof paymentMethod)}
                        className="mr-3"
                      />
                      <span className="font-semibold">Paiement à la livraison</span>
                    </label>
                  </div>

                  {/* Card Payment Form */}
                  {paymentMethod === "card" && (
                    <div className="space-y-4 p-4 bg-muted rounded-lg border border-border">
                      <Input
                        placeholder="Nom sur la carte"
                        value={cardData.cardName}
                        onChange={(e) => setCardData({ ...cardData, cardName: e.target.value })}
                        required
                      />
                      <Input
                        placeholder="Numéro de carte (16 chiffres)"
                        value={cardData.cardNumber}
                        onChange={(e) => setCardData({ ...cardData, cardNumber: e.target.value })}
                        maxLength={16}
                        required
                      />
                      <div className="grid grid-cols-2 gap-4">
                        <Input
                          placeholder="MM/AA"
                          value={cardData.expiry}
                          onChange={(e) => setCardData({ ...cardData, expiry: e.target.value })}
                          maxLength={5}
                          required
                        />
                        <Input
                          placeholder="CVV"
                          type="password"
                          value={cardData.cvv}
                          onChange={(e) => setCardData({ ...cardData, cvv: e.target.value })}
                          maxLength={3}
                          required
                        />
                      </div>
                    </div>
                  )}

                  {/* Mobile Money Info */}
                  {(paymentMethod === "yas" || paymentMethod === "moov") && (
                    <div className="space-y-4">
                      <Input
                        type="tel"
                        placeholder="Numéro de téléphone"
                        value={mobileData.phoneNumber}
                        onChange={(e) => setMobileData({ phoneNumber: e.target.value })}
                        required
                        pattern="[0-9+\s\-]+"
                      />
                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg text-sm text-blue-900">
                        {paymentMethod === "yas" ? (
                          <div>
                            <p className="font-semibold mb-2">Paiement YAS</p>
                            <p>Vous recevrez un SMS avec les instructions de paiement. Veuillez confirmer votre paiement YAS.</p>
                          </div>
                        ) : (
                          <div>
                            <p className="font-semibold mb-2">Paiement Moov</p>
                            <p>Vous recevrez un SMS avec les instructions de paiement. Veuillez confirmer votre paiement Moov.</p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Delivery Payment Info */}
                  {paymentMethod === "delivery" && (
                    <div className="p-4 bg-green-50 border border-green-200 rounded-lg text-sm text-green-900">
                      Vous pouvez payer directement lors de la livraison. Les frais de livraison s'appliqueront.
                    </div>
                  )}

                  <div className="flex gap-4">
                    <Button
                      type="button"
                      onClick={() => setStep("shipping")}
                      variant="outline"
                      className="flex-1 bg-transparent"
                    >
                      <ChevronLeft size={16} className="mr-2" />
                      Retour
                    </Button>
                    <Button
                      type="submit"
                      disabled={isProcessing}
                      className="flex-1 bg-accent hover:bg-accent/90 text-accent-foreground"
                    >
                      {isProcessing ? "Traitement..." : "Confirmer la commande"}
                    </Button>
                  </div>
                </form>
              </div>
            )}

            {/* Confirmation Step */}
            {step === "confirmation" && (
              <div className="bg-card border border-border rounded-lg p-8 text-center">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-4xl">✓</span>
                </div>
                <h2 className="text-3xl font-bold text-foreground mb-4">Commande confirmée!</h2>
                <p className="text-muted-foreground mb-8">
                  Numéro de commande: <span className="font-bold text-foreground">#{orderNumber || `SE-${Date.now()}`}</span>
                </p>

                <div className="bg-muted p-6 rounded-lg mb-8 text-left">
                  <h3 className="font-semibold mb-4">Détails de la commande</h3>
                  <div className="space-y-2 text-sm">
                    <p>
                      <span className="text-muted-foreground">Email:</span>{" "}
                      <span className="font-semibold">{formData.email}</span>
                    </p>
                    <p>
                      <span className="text-muted-foreground">Adresse de livraison:</span>{" "}
                      <span className="font-semibold">
                        {formData.address}, {formData.city}
                      </span>
                    </p>
                    <p>
                      <span className="text-muted-foreground">Méthode de paiement:</span>{" "}
                      <span className="font-semibold">
                        {paymentMethod === "card"
                          ? "Carte Bancaire"
                          : paymentMethod === "yas"
                            ? "YAS"
                            : paymentMethod === "moov"
                              ? "Moov"
                              : "Paiement à la livraison"}
                      </span>
                    </p>
                  </div>
                </div>

                <p className="text-muted-foreground text-sm mb-6">
                  Un email de confirmation a été envoyé. Vous pouvez suivre votre commande sur votre compte.
                </p>

                <div className="flex gap-4">
                  <Link href="/products" className="flex-1">
                    <Button variant="outline" className="w-full bg-transparent">
                      Continuer vos achats
                    </Button>
                  </Link>
                  <Link href="/orders" className="flex-1">
                    <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                      Voir mes commandes
                    </Button>
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-card border border-border rounded-lg p-6 sticky top-24">
              <h3 className="font-bold text-foreground mb-4">Résumé</h3>

              <div className="space-y-3 mb-4 pb-4 border-b border-border">
                <div className="text-sm">
                  <p className="text-muted-foreground">3 articles</p>
                  <p className="font-semibold">{subtotal.toLocaleString()} FCFA</p>
                </div>
              </div>

              <div className="space-y-2 text-sm mb-4 pb-4 border-b border-border">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Livraison</span>
                  <span className="font-semibold">{shipping.toLocaleString()} FCFA</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Taxes (5%)</span>
                  <span className="font-semibold">{tax.toLocaleString()} FCFA</span>
                </div>
              </div>

              <div className="flex justify-between">
                <span className="font-bold">Total</span>
                <span className="text-2xl font-bold text-accent">{total.toLocaleString()} FCFA</span>
              </div>

              <div className="mt-6 p-3 bg-blue-50 border border-blue-200 rounded text-xs text-blue-900 flex gap-2">
                <Shield size={16} className="flex-shrink-0 mt-0.5" />
                <span>Paiement sécurisé SSL crypté</span>
              </div>
            </div>
          </div>
        </div>
              </>
            )}
          </>
        )}
      </main>

      <Footer />
    </div>
  )
}
