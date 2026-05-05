 "use client"

import { createContext, useContext, useEffect, useState, useCallback, ReactNode } from "react"
import { useAuth } from "@/components/auth-context"

export interface CartItem {
  id: string
  name: string
  price: number
  image: string
  quantity: number
  productId?: string
}

interface CartContextType {
  items: CartItem[]
  addToCart: (product: Omit<CartItem, "quantity">) => void
  removeFromCart: (id: string) => void
  updateQuantity: (id: string, quantity: number) => void
  clearCart: () => void
  createOrder: (shippingAddress: string, paymentMethod: string) => Promise<any>
  cartTotal: number
  itemCount: number
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [isHydrated, setIsHydrated] = useState(false)
  const { user } = useAuth()

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem("cart")
    if (savedCart) {
      try {
        setItems(JSON.parse(savedCart))
      } catch (error) {
        console.error("Error loading cart from localStorage:", error)
      }
    }
    setIsHydrated(true)
  }, [])

  // Load cart from database when user is authenticated
  useEffect(() => {
    if (user?.id && isHydrated) {
      loadCartFromDatabase(user.id)
    }
  }, [user?.id, isHydrated])

  // Save cart to localStorage whenever items change
  useEffect(() => {
    if (isHydrated) {
      localStorage.setItem("cart", JSON.stringify(items))
    }
  }, [items, isHydrated])

  // Function to load cart from database
  const loadCartFromDatabase = async (userId: string) => {
    try {
      const response = await fetch("/api/cart", {
        headers: {
          "x-user-id": userId,
        },
      })

      if (response.ok) {
        const result = await response.json()
        if (result.success && result.data) {
          const dbItems = result.data.map((item: any) => ({
            id: item.productId,
            productId: item.productId,
            name: item.product?.name || "",
            price: Number(item.product?.price) || 0,
            image: item.product?.imageUrl || "",
            quantity: item.quantity,
          }))
          setItems(dbItems)
        }
      }
    } catch (error) {
      console.error("Error loading cart from database:", error)
    }
  }

  const addToCart = useCallback(
    async (product: Omit<CartItem, "quantity">) => {
      const productId = product.productId || product.id

      // Update local state immediately
      setItems((prevItems) => {
        const existingItem = prevItems.find((item) => item.id === product.id)
        if (existingItem) {
          return prevItems.map((item) =>
            item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
          )
        }
        return [...prevItems, { ...product, quantity: 1 }]
      })

      // Save to database if user is authenticated
      if (user?.id) {
        try {
          const response = await fetch("/api/cart", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "x-user-id": user.id,
            },
            body: JSON.stringify({
              productId,
              quantity: 1,
            }),
          })

          if (!response.ok) {
            const errorData = await response.json().catch(() => ({}))
            console.warn(`Failed to add item to cart in database (${response.status}):`, errorData)
          }
        } catch (error) {
          console.warn("Error adding to cart in database:", error)
        }
      }
    },
    [user?.id]
  )

  const removeFromCart = useCallback(
    async (id: string) => {
      setItems((prevItems) => prevItems.filter((item) => item.id !== id))

      // Remove from database if user is authenticated
      if (user?.id) {
        try {
          const response = await fetch(`/api/cart?productId=${id}`, {
            method: "DELETE",
            headers: {
              "x-user-id": user.id,
            },
          })

          if (!response.ok) {
            const errorData = await response.json().catch(() => ({}))
            console.warn(`Failed to remove item from cart in database (${response.status}):`, errorData)
          }
        } catch (error) {
          console.warn("Error removing from cart in database:", error)
        }
      }
    },
    [user?.id]
  )

  const updateQuantity = useCallback(
    async (id: string, quantity: number) => {
      setItems((prevItems) => {
        if (quantity <= 0) {
          return prevItems.filter((item) => item.id !== id)
        }
        return prevItems.map((item) => (item.id === id ? { ...item, quantity } : item))
      })

      // Update in database if user is authenticated
      if (user?.id) {
        try {
          const response = await fetch("/api/cart", {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
              "x-user-id": user.id,
            },
            body: JSON.stringify({
              productId: id,
              quantity,
            }),
          })

          if (!response.ok) {
            const errorData = await response.json().catch(() => ({}))
            console.warn(`Failed to update cart in database (${response.status}):`, errorData)
          }
        } catch (error) {
          console.warn("Error updating quantity in database:", error)
        }
      }
    },
    [user?.id]
  )

  const clearCart = useCallback(async () => {
    setItems([])

    // Clear from database if user is authenticated
    if (user?.id) {
      try {
        const response = await fetch("/api/cart/clear", {
          method: "DELETE",
          headers: {
            "x-user-id": user.id,
          },
        })

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}))
          console.error(`Failed to clear cart in database: ${response.status}`, errorData)
        }
      } catch (error) {
        console.error("Error clearing cart:", error)
      }
    }
  }, [user?.id])

  const createOrder = useCallback(
    async (shippingAddress: string, paymentMethod: string) => {
      if (!user?.id) {
        throw new Error("User must be authenticated to create an order")
      }

      if (items.length === 0) {
        throw new Error("Cart is empty")
      }

      try {
        const response = await fetch("/api/orders/create", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-user-id": user.id,
          },
          body: JSON.stringify({
            shippingAddress,
            paymentMethod,
          }),
        })

        if (!response.ok) {
          const error = await response.json()
          throw new Error(error.error || "Failed to create order")
        }

        const result = await response.json()
        
        // Clear local cart after successful order
        setItems([])
        localStorage.removeItem("cart")

        return result.data
      } catch (error) {
        console.error("Error creating order:", error)
        throw error
      }
    },
    [user?.id, items.length]
  )

  const cartTotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)

  const value: CartContextType = {
    items,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    createOrder,
    cartTotal,
    itemCount,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart(): CartContextType {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider")
  }
  return context
}
