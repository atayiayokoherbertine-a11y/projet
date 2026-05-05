"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { ChevronRight, Package, Truck, CheckCircle, Clock, Eye, AlertCircle } from "lucide-react"

interface Order {
  id: string
  orderNumber: string
  date: string
  total: string
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled"
  items: number
  estimatedDelivery?: string
  products?: Array<{ name: string; quantity: number; price: string }>
}

const SAMPLE_ORDERS: Order[] = [
  {
    id: "sample-1",
    orderNumber: "#SE-2024-001234",
    date: "2024-01-15",
    total: "102.5K FC",
    status: "delivered",
    items: 3,
    estimatedDelivery: "2024-01-20",
    products: [
      { name: "Câble électrique 2.5mm", quantity: 2, price: "25K FC" },
      { name: "Prise murale 3P", quantity: 1, price: "12K FC" },
    ],
  },
  {
    id: "sample-2",
    orderNumber: "#SE-2024-001233",
    date: "2024-01-10",
    total: "75K FC",
    status: "shipped",
    items: 2,
    estimatedDelivery: "2024-01-18",
    products: [
      { name: "Disjoncteur 32A", quantity: 1, price: "45K FC" },
      { name: "Boîte de jonction électrique", quantity: 2, price: "15K FC" },
    ],
  },
  {
    id: "sample-3",
    orderNumber: "#SE-2024-001232",
    date: "2024-01-08",
    total: "180K FC",
    status: "processing",
    items: 5,
    estimatedDelivery: "2024-01-17",
    products: [
      { name: "Transformateur électrique", quantity: 1, price: "150K FC" },
    ],
  },
  {
    id: "sample-4",
    orderNumber: "#SE-2024-001231",
    date: "2024-01-05",
    total: "45K FC",
    status: "pending",
    items: 1,
    estimatedDelivery: "2024-01-16",
    products: [
      { name: "Câble USB", quantity: 5, price: "9K FC" },
    ],
  },
]

export default function OrdersPage() {
  const [selectedStatus, setSelectedStatus] = useState<string | null>(null)
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null)
  const [userOrders, setUserOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [showSampleOrders, setShowSampleOrders] = useState(true)

  useEffect(() => {
    fetchUserOrders()
  }, [])

  const fetchUserOrders = async () => {
    try {
      const userData = localStorage.getItem('user')
      if (userData) {
        const user = JSON.parse(userData)
        const response = await fetch(`/api/orders?userId=${user.id}`)
        if (response.ok) {
          const orders = await response.json()
          const formattedOrders = orders.map((order: any) => ({
            id: order.id,
            orderNumber: order.orderNumber,
            date: new Date(order.createdAt).toLocaleDateString('fr-FR'),
            total: `${(order.total / 1000).toFixed(1)}K FC`,
            status: order.status || "pending",
            items: order.orderItems?.length || 0,
            estimatedDelivery: order.estimatedDelivery ? new Date(order.estimatedDelivery).toLocaleDateString('fr-FR') : undefined,
            products: order.orderItems?.map((item: any) => ({
              name: item.product?.name || 'Produit',
              quantity: item.quantity,
              price: `${(item.price / 1000).toFixed(1)}K FC`
            }))
          }))
          setUserOrders(formattedOrders)
          setShowSampleOrders(formattedOrders.length === 0)
        }
      }
    } catch (error) {
      console.error('Erreur lors du chargement des commandes:', error)
      setShowSampleOrders(true)
    } finally {
      setLoading(false)
    }
  }

  // Combine user orders with sample orders if needed
  const allOrders = showSampleOrders ? [...userOrders, ...SAMPLE_ORDERS] : userOrders

  const filteredOrders = selectedStatus
    ? allOrders.filter((order) => order.status === selectedStatus)
    : allOrders

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending":
        return <Clock className="text-yellow-600" size={20} />
      case "processing":
        return <Package className="text-blue-600" size={20} />
      case "shipped":
        return <Truck className="text-purple-600" size={20} />
      case "delivered":
        return <CheckCircle className="text-green-600" size={20} />
      case "cancelled":
        return <AlertCircle className="text-red-600" size={20} />
      default:
        return null
    }
  }

  const getStatusLabel = (status: string) => {
    const labels: Record<string, string> = {
      pending: "En attente",
      processing: "En traitement",
      shipped: "Expédié",
      delivered: "Livré",
      cancelled: "Annulé",
    }
    return labels[status] || status
  }

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      pending: "bg-yellow-100 text-yellow-800",
      processing: "bg-blue-100 text-blue-800",
      shipped: "bg-purple-100 text-purple-800",
      delivered: "bg-green-100 text-green-800",
      cancelled: "bg-red-100 text-red-800",
    }
    return colors[status] || "bg-gray-100 text-gray-800"
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1 max-w-4xl mx-auto px-4 py-8 w-full">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Mes commandes</h1>
          <p className="text-muted-foreground">Suivez l'état de vos commandes et livraisons</p>
        </div>

        {/* Status Filter */}
        <div className="mb-8 flex gap-2 flex-wrap">
          <button
            onClick={() => setSelectedStatus(null)}
            className={`px-4 py-2 rounded-lg font-semibold transition ${
              selectedStatus === null
                ? "bg-accent text-accent-foreground"
                : "bg-card border border-border hover:bg-muted"
            }`}
          >
            Toutes les commandes ({allOrders.length})
          </button>
          {["pending", "processing", "shipped", "delivered"].map((status) => {
            const count = allOrders.filter((o) => o.status === status).length
            return (
              <button
                key={status}
                onClick={() => setSelectedStatus(status)}
                className={`px-4 py-2 rounded-lg font-semibold transition ${
                  selectedStatus === status
                    ? "bg-accent text-accent-foreground"
                    : "bg-card border border-border hover:bg-muted"
                }`}
              >
                {getStatusLabel(status)} ({count})
              </button>
            )
          })}
        </div>

        {/* Show label for real vs sample orders */}
        {showSampleOrders && userOrders.length > 0 && (
          <div className="mb-6 p-4 bg-blue-100 border border-blue-300 rounded-lg">
            <p className="text-blue-900">
              <span className="font-semibold">Vos vraies commandes :</span> Les commandes que vous avez passées apparaissent en haut de la liste. Les autres sont des exemples.
            </p>
          </div>
        )}

        {/* Orders List */}
        {filteredOrders.length > 0 ? (
          <div className="space-y-4">
            {filteredOrders.map((order) => (
              <div key={order.id} className="bg-card border border-border rounded-lg overflow-hidden">
                {/* Order Header */}
                <button
                  onClick={() => setExpandedOrder(expandedOrder === order.id ? null : order.id)}
                  className="w-full p-6 flex items-center justify-between hover:bg-muted transition"
                >
                  <div className="flex items-center gap-6 flex-1 text-left">
                    {/* Status Icon */}
                    <div className="flex-shrink-0">{getStatusIcon(order.status)}</div>

                    {/* Order Info */}
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-2">
                        <h3 className="text-lg font-semibold text-foreground">{order.orderNumber}</h3>
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(order.status)}`}
                        >
                          {getStatusLabel(order.status)}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {order.items} article(s) - {order.date}
                      </p>
                    </div>

                    {/* Total */}
                    <div className="text-right flex-shrink-0">
                      <p className="text-lg font-bold text-accent">{order.total}</p>
                    </div>
                  </div>

                  {/* Expand Icon */}
                  <ChevronRight
                    size={24}
                    className={`ml-4 text-muted-foreground transition ${expandedOrder === order.id ? "rotate-90" : ""}`}
                  />
                </button>

                {/* Expanded Content */}
                {expandedOrder === order.id && (
                  <div className="px-6 py-6 border-t border-border bg-muted/50">
                    {/* Timeline */}
                    <div className="mb-6">
                      <h4 className="font-semibold text-foreground mb-4">Suivi de livraison</h4>
                      <div className="space-y-3">
                        {[
                          { label: "Commande confirmée", date: "15 Jan 2024", completed: true },
                          {
                            label: "En traitement",
                            date: "15 Jan 2024",
                            completed: order.status !== "pending",
                          },
                          {
                            label: "Expédié",
                            date: "16 Jan 2024",
                            completed: ["shipped", "delivered"].includes(order.status),
                          },
                          {
                            label: "Livré",
                            date: order.estimatedDelivery,
                            completed: order.status === "delivered",
                          },
                        ].map((step, index) => (
                          <div key={index} className="flex items-start gap-4">
                            <div
                              className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                                step.completed ? "bg-green-100" : "bg-muted border border-border"
                              }`}
                            >
                              {step.completed && <CheckCircle size={20} className="text-green-600" />}
                            </div>
                            <div className="flex-1">
                              <p
                                className={`font-semibold ${step.completed ? "text-foreground" : "text-muted-foreground"}`}
                              >
                                {step.label}
                              </p>
                              <p className="text-sm text-muted-foreground">{step.date}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Order Details */}
                    <div className="mb-6 pb-6 border-b border-border">
                      <h4 className="font-semibold text-foreground mb-3">Détails de la commande</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Numéro:</span>
                          <span className="font-semibold">{order.orderNumber}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Date:</span>
                          <span className="font-semibold">{order.date}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Articles:</span>
                          <span className="font-semibold">{order.items}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Total:</span>
                          <span className="font-bold text-accent">{order.total}</span>
                        </div>
                      </div>
                    </div>

                    {/* Products Preview */}
                    {order.products && order.products.length > 0 && (
                      <div className="mb-6 pb-6 border-b border-border">
                        <h4 className="font-semibold text-foreground mb-3">Articles</h4>
                        <div className="space-y-2 text-sm">
                          {order.products.map((product, idx) => (
                            <div key={idx} className="flex justify-between">
                              <span className="text-muted-foreground">{product.name} x{product.quantity}</span>
                              <span className="font-semibold">{product.price}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Actions */}
                    <div className="flex gap-3">
                      <Link href={`/orders/${order.id}`}>
                        <Button className="bg-accent hover:bg-accent/90 text-accent-foreground" size="sm">
                          <Eye size={16} className="mr-2" />
                          Voir les détails
                        </Button>
                      </Link>
                      <Button variant="outline" className="bg-transparent" size="sm">
                        Télécharger facture
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Package size={40} className="text-muted-foreground" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-2">Aucune commande</h2>
            <p className="text-muted-foreground mb-6">Vous n'avez pas encore de commande avec ce statut</p>
            <Link href="/products">
              <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">Découvrir nos produits</Button>
            </Link>
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}
