"use client"

import Link from "next/link"
import { ShoppingCart, X } from "lucide-react"
import { useState } from "react"
import { useCart } from "@/components/cart-context"
import { Button } from "@/components/ui/button"

export default function CartModal() {
  const [isOpen, setIsOpen] = useState(false)
  const { items: cartItems, cartTotal, itemCount } = useCart()

  const subtotal = cartTotal
  const shipping = subtotal > 100000 ? 0 : 5000
  const tax = Math.floor(subtotal * 0.05)
  const total = subtotal + shipping + tax

  return (
    <div className="relative">
      {/* Cart Icon Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 hover:text-accent transition"
      >
        <ShoppingCart size={24} />
        {itemCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-accent text-accent-foreground text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
            {itemCount}
          </span>
        )}
      </button>

      {/* Cart Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setIsOpen(false)}
          />

          {/* Modal Content */}
          <div className="absolute right-0 top-0 h-full w-full max-w-md bg-background shadow-lg flex flex-col rounded-l-lg">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b">
              <h2 className="text-xl font-bold">Panier</h2>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 hover:bg-secondary rounded"
              >
                <X size={20} />
              </button>
            </div>

            {/* Items List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {cartItems.length > 0 ? (
                cartItems.map((item) => (
                  <div key={item.id} className="flex gap-3 pb-3 border-b last:border-b-0">
                    {/* Product Image */}
                    <img
                      src={item.image || "/placeholder.svg"}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded bg-muted"
                    />

                    {/* Product Info */}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-sm truncate">
                        {item.name}
                      </h3>
                      <p className="text-xs text-muted-foreground">
                        Qty: {item.quantity}
                      </p>
                      <p className="text-sm font-bold text-accent mt-1">
                        {(item.price * item.quantity).toLocaleString()} XOF
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="flex items-center justify-center h-32 text-muted-foreground">
                  <p>Panier vide</p>
                </div>
              )}
            </div>

            {/* Summary */}
            {cartItems.length > 0 && (
              <div className="border-t p-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Sous-total:</span>
                  <span>{subtotal.toLocaleString()} XOF</span>
                </div>
                <div className="flex justify-between">
                  <span>Livraison:</span>
                  <span>{shipping === 0 ? "Gratuit" : `${shipping.toLocaleString()} XOF`}</span>
                </div>
                <div className="flex justify-between">
                  <span>TVA (5%):</span>
                  <span>{tax.toLocaleString()} XOF</span>
                </div>
                <div className="flex justify-between font-bold text-base border-t pt-2">
                  <span>Total:</span>
                  <span className="text-accent">{total.toLocaleString()} XOF</span>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="border-t p-4 space-y-3">
              <Link href="/checkout" onClick={() => setIsOpen(false)} className="w-full">
                <Button className="w-full bg-accent hover:bg-accent/90">
                  Payer
                </Button>
              </Link>
              <Link href="/cart" onClick={() => setIsOpen(false)} className="w-full">
                <Button variant="outline" className="w-full">
                  Voir le panier
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
