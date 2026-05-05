"use client"

import Link from "next/link"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { ChevronLeft, Download, Phone, Mail, MapPin, Truck, CheckCircle, Package, Clock } from "lucide-react"
import { useState } from "react"

interface OrderItem {
  id: string
  name: string
  quantity: number
  price: number
  image?: string
}

interface OrderDetails {
  id: string
  orderNumber: string
  date: string
  status: "pending" | "processing" | "shipped" | "delivered"
  items: OrderItem[]
  subtotal: number
  shipping: number
  tax: number
  total: number
  estimatedDelivery: string
  shippingAddress: {
    fullName: string
    street: string
    city: string
    country: string
  }
  phone: string
  email: string
}

const mockOrder: OrderDetails = {
  id: "1",
  orderNumber: "#SE-2024-001234",
  date: "2024-01-15",
  status: "delivered",
  items: [
    {
      id: "1",
      name: "Câble électrique 2.5mm",
      quantity: 2,
      price: 25000,
      image: "/electrical-cable-wire.jpg",
    },
    {
      id: "2",
      name: "Prise murale 3P",
      quantity: 1,
      price: 12000,
      image: "/electrical-outlet-socket.jpg",
    },
    {
      id: "3",
      name: "Disjoncteur 32A",
      quantity: 1,
      price: 45000,
      image: "/circuit-breaker-electrical.jpg",
    },
  ],
  subtotal: 82000,
  shipping: 5000,
  tax: 4100,
  total: 91100,
  estimatedDelivery: "2024-01-20",
  shippingAddress: {
    fullName: "Jean Dupont",
    street: "123 Rue Principale",
    city: "Anéhocré",
    country: "Togo",
  },
  phone: "+228 XXXX XXXX",
  email: "jean.dupont@example.com",
}

const getStatusIcon = (status: string) => {
  switch (status) {
    case "pending":
      return <Clock className="text-yellow-600" size={24} />
    case "processing":
      return <Package className="text-blue-600" size={24} />
    case "shipped":
      return <Truck className="text-purple-600" size={24} />
    case "delivered":
      return <CheckCircle className="text-green-600" size={24} />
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
  }
  return labels[status] || status
}

export default function OrderDetailsPage({ params }: { params: { id: string } }) {
  const [isDownloading, setIsDownloading] = useState(false)

  const handleDownloadInvoice = () => {
    setIsDownloading(true)
    setTimeout(() => setIsDownloading(false), 1000)
  }

  const timelineSteps = [
    { label: "Commande confirmée", status: "done", date: "15 Jan 09:30" },
    { label: "En traitement", status: mockOrder.status !== "pending" ? "done" : "pending", date: "15 Jan 14:20" },
    {
      label: "Expédié",
      status: ["shipped", "delivered"].includes(mockOrder.status) ? "done" : "pending",
      date: "16 Jan 08:15",
    },
    {
      label: "En transit",
      status: mockOrder.status === "shipped" ? "active" : mockOrder.status === "delivered" ? "done" : "pending",
      date: mockOrder.status === "delivered" ? "19 Jan" : "En cours",
    },
    { label: "Livré", status: mockOrder.status === "delivered" ? "done" : "pending", date: mockOrder.estimatedDelivery },
  ]

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navbar />

      <main className="flex-1 max-w-6xl mx-auto px-4 py-8 w-full">
        {/* Breadcrumb */}
        <div className="mb-8">
          <Link href="/orders" className="flex items-center gap-2 text-accent hover:text-accent/80 transition mb-6">
            <ChevronLeft size={18} />
            <span>Retour à mes commandes</span>
          </Link>
        </div>

        {/* Header */}
        <div className="mb-8 flex items-start justify-between">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-2">{mockOrder.orderNumber}</h1>
            <p className="text-muted-foreground">Commande du {mockOrder.date}</p>
          </div>
          <div className="flex items-center gap-3 bg-card border border-border rounded-lg px-6 py-3">
            {getStatusIcon(mockOrder.status)}
            <div>
              <p className="text-sm text-muted-foreground">Statut</p>
              <p className="font-semibold text-foreground">{getStatusLabel(mockOrder.status)}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Timeline/Status */}
            <div className="bg-card border border-border rounded-lg p-6">
              <h2 className="text-lg font-bold text-foreground mb-6 flex items-center gap-2">
                <Truck size={20} />
                Suivi de la livraison
              </h2>

              <div className="space-y-6">
                {timelineSteps.map((step, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 font-bold transition ${
                        step.status === "done"
                          ? "bg-green-100 text-green-600"
                          : step.status === "active"
                            ? "bg-accent text-accent-foreground animate-pulse"
                            : "bg-muted text-muted-foreground border border-border"
                      }`}
                    >
                      {step.status === "done" ? "✓" : step.status === "active" ? ">" : ""}
                    </div>
                    <div className="flex-1">
                      <p className={`font-semibold ${step.status !== "pending" ? "text-foreground" : "text-muted-foreground"}`}>
                        {step.label}
                      </p>
                      <p className="text-sm text-muted-foreground">{step.date}</p>
                    </div>
                    {index < timelineSteps.length - 1 && (
                      <div
                        className={`absolute left-5 top-20 h-12 border-l-2 ${
                          ["done", "active"].includes(step.status) ? "border-green-200" : "border-border"
                        }`}
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Order Items */}
            <div className="bg-card border border-border rounded-lg p-6">
              <h2 className="text-lg font-bold text-foreground mb-6">Articles commandés</h2>

              <div className="space-y-4">
                {mockOrder.items.map((item) => (
                  <div key={item.id} className="flex gap-4 pb-4 border-b border-border last:border-0 last:pb-0">
                    <div className="w-24 h-24 flex-shrink-0 bg-muted rounded-lg overflow-hidden">
                      <img
                        src={item.image || "/placeholder.svg"}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground mb-1">{item.name}</h3>
                      <p className="text-sm text-muted-foreground mb-2">Quantité: {item.quantity}</p>
                      <div className="flex items-baseline gap-2">
                        <p className="text-sm text-muted-foreground">Prix unitaire:</p>
                        <p className="font-semibold text-foreground">{(item.price / 1000).toFixed(1)}K FC</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-accent">{((item.price * item.quantity) / 1000).toFixed(1)}K FC</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Order Summary */}
              <div className="mt-8 pt-6 border-t border-border space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Sous-total</span>
                  <span className="font-medium">{(mockOrder.subtotal / 1000).toFixed(1)}K FC</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Frais de livraison</span>
                  <span className="font-medium">{(mockOrder.shipping / 1000).toFixed(1)}K FC</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Taxes</span>
                  <span className="font-medium">{(mockOrder.tax / 1000).toFixed(1)}K FC</span>
                </div>
                <div className="flex justify-between text-lg font-bold border-t border-border pt-3 mt-3">
                  <span>Total</span>
                  <span className="text-accent text-2xl">{(mockOrder.total / 1000).toFixed(1)}K FC</span>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Shipping Address */}
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="font-bold text-foreground mb-4 flex items-center gap-2">
                <MapPin size={18} />
                Adresse de livraison
              </h3>
              <div className="space-y-1 text-sm">
                <p className="font-semibold text-foreground">{mockOrder.shippingAddress.fullName}</p>
                <p className="text-muted-foreground">{mockOrder.shippingAddress.street}</p>
                <p className="text-muted-foreground">
                  {mockOrder.shippingAddress.city}, {mockOrder.shippingAddress.country}
                </p>
              </div>
            </div>

            {/* Contact Support */}
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="font-bold text-foreground mb-4">Besoin d'aide?</h3>

              <div className="space-y-3 mb-6">
                <a
                  href={`tel:${mockOrder.phone}`}
                  className="flex items-center gap-3 p-3 rounded-lg bg-muted hover:bg-muted/80 transition"
                >
                  <Phone size={18} className="text-accent flex-shrink-0" />
                  <span className="text-sm text-foreground">{mockOrder.phone}</span>
                </a>
                <a
                  href={`mailto:${mockOrder.email}`}
                  className="flex items-center gap-3 p-3 rounded-lg bg-muted hover:bg-muted/80 transition"
                >
                  <Mail size={18} className="text-accent flex-shrink-0" />
                  <span className="text-sm text-foreground break-all">{mockOrder.email}</span>
                </a>
              </div>

              <p className="text-xs text-muted-foreground">
                Nous sommes disponibles du lundi au samedi, 8h00 - 18h00 (HEC)
              </p>
            </div>

            {/* Order Info */}
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="font-bold text-foreground mb-4">Informations de commande</h3>

              <div className="space-y-3 text-sm">
                <div>
                  <p className="text-muted-foreground text-xs uppercase font-semibold mb-1">Numéro de commande</p>
                  <p className="font-semibold text-foreground">{mockOrder.orderNumber}</p>
                </div>
                <div>
                  <p className="text-muted-foreground text-xs uppercase font-semibold mb-1">Date de commande</p>
                  <p className="font-semibold text-foreground">{mockOrder.date}</p>
                </div>
                <div>
                  <p className="text-muted-foreground text-xs uppercase font-semibold mb-1">Livraison estimée</p>
                  <p className="font-semibold text-foreground">{mockOrder.estimatedDelivery}</p>
                </div>
                <div>
                  <p className="text-muted-foreground text-xs uppercase font-semibold mb-1">Nombre d'articles</p>
                  <p className="font-semibold text-foreground">{mockOrder.items.length}</p>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3">
              <Button
                onClick={handleDownloadInvoice}
                disabled={isDownloading}
                className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
              >
                <Download size={16} className="mr-2" />
                {isDownloading ? "Téléchargement..." : "Télécharger facture"}
              </Button>
              <Button variant="outline" className="w-full">
                Imprimer
              </Button>
              <Button variant="outline" className="w-full text-red-600 hover:text-red-700">
                Signaler un problème
              </Button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
