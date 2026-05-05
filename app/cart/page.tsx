"use client"

import { useState } from "react"
import Link from "next/link"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Trash2, ChevronLeft, Plus, Minus } from "lucide-react"
import { useCart } from "@/components/cart-context"

export default function CartPage() {
  const { items: cartItems, updateQuantity, removeFromCart, cartTotal } = useCart()

  const subtotal = cartTotal
  const shipping = subtotal > 100000 ? 0 : 5000
  const tax = Math.floor(subtotal * 0.05) // 5% tax
  const total = subtotal + shipping + tax

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 py-8 w-full">
        {/* Header */}
        <div className="mb-8">
          <Link href="/products" className="flex items-center gap-1 text-accent hover:text-accent/80 transition mb-4">
            <ChevronLeft size={16} />
            Continuer vos achats
          </Link>
          <h1 className="text-4xl font-bold text-foreground">Panier</h1>
        </div>

        {cartItems.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <div key={item.id} className="bg-card border border-border rounded-lg p-4 flex gap-4">
                    {/* Product Image */}
                    <img
                      src={item.image || "/placeholder.svg"}
                      alt={item.name}
                      className="w-24 h-24 object-cover rounded-lg bg-muted"
                    />

                    {/* Product Details */}
                    <div className="flex-1">
                      <Link href={`/products/${item.id}`}>
                        <h3 className="text-lg font-semibold text-foreground hover:text-accent transition">
                          {item.name}
                        </h3>
                      </Link>
                      <p className="text-2xl font-bold text-accent mt-2">{item.price.toLocaleString()} FCFA</p>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-3">
                      <div className="flex items-center border border-border rounded-lg overflow-hidden bg-background">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="px-3 py-2 hover:bg-muted transition"
                        >
                          <Minus size={16} />
                        </button>
                        <input
                          type="number"
                          value={item.quantity}
                          onChange={(e) => updateQuantity(item.id, Math.max(1, Number(e.target.value)))}
                          className="w-12 text-center border-l border-r border-border outline-none bg-background"
                        />
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="px-3 py-2 hover:bg-muted transition"
                        >
                          <Plus size={16} />
                        </button>
                      </div>

                      <p className="text-lg font-semibold text-foreground w-20 text-right">
                        {(item.price * item.quantity).toLocaleString()} FCFA
                      </p>

                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Continue Shopping */}
              <div className="mt-8">
                <Link href="/products">
                  <Button variant="outline" className="bg-transparent">
                    Continuer vos achats
                  </Button>
                </Link>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-card border border-border rounded-lg p-6 sticky top-24">
                <h2 className="text-xl font-bold text-foreground mb-4">Résumé de la commande</h2>

                <div className="space-y-3 mb-6 pb-6 border-b border-border">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Sous-total</span>
                    <span className="font-semibold">{subtotal.toLocaleString()} FCFA</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Livraison</span>
                    <span className="font-semibold">
                      {shipping === 0 ? "Gratuite" : shipping.toLocaleString() + " FCFA"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Taxes (5%)</span>
                    <span className="font-semibold">{tax.toLocaleString()} FCFA</span>
                  </div>
                </div>

                <div className="flex justify-between mb-6">
                  <span className="text-lg font-bold text-foreground">Total</span>
                  <span className="text-2xl font-bold text-accent">{total.toLocaleString()} FCFA</span>
                </div>

                <Link href="/checkout">
                  <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground mb-3">
                    Passer la commande
                  </Button>
                </Link>

                <p className="text-xs text-muted-foreground text-center">
                  Livraison gratuite pour les commandes de plus de 100 000 FCFA
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-4xl">🛒</span>
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-2">Panier vide</h2>
            <p className="text-muted-foreground mb-6">Vous n'avez pas encore ajouté d'articles</p>
            <Link href="/products">
              <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">Découvrir les produits</Button>
            </Link>
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}
