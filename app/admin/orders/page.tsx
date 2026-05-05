"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import {
  ArrowLeft,
  Eye,
  Printer,
  Search,
  AlertCircle,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface Order {
  id: string
  customer: string
  email: string
  date: string
  amount: number
  status: "pending" | "processing" | "shipped" | "delivered"
  items: number
}

export default function AdminOrdersPage() {
  const router = useRouter()
  const [orders, setOrders] = useState<Order[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const adminData = localStorage.getItem("admin")
    if (!adminData) {
      router.push("/admin/login")
      return
    }

    // Load mock orders
    const mockOrders: Order[] = [
      {
        id: "COM-2024-001",
        customer: "Jean Dupont",
        email: "jean@example.com",
        date: "2024-12-19",
        amount: 125000,
        status: "shipped",
        items: 3,
      },
      {
        id: "COM-2024-002",
        customer: "Marie Martin",
        email: "marie@example.com",
        date: "2024-12-18",
        amount: 85000,
        status: "delivered",
        items: 2,
      },
      {
        id: "COM-2024-003",
        customer: "Pierre Bernard",
        email: "pierre@example.com",
        date: "2024-12-17",
        amount: 35000,
        status: "processing",
        items: 1,
      },
      {
        id: "COM-2024-004",
        customer: "Sophie Laurent",
        email: "sophie@example.com",
        date: "2024-12-17",
        amount: 95000,
        status: "pending",
        items: 4,
      },
    ]
    setOrders(mockOrders)
    setIsLoading(false)
  }, [router])

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      pending: "bg-yellow-100 dark:bg-yellow-950 text-yellow-700 dark:text-yellow-300",
      processing: "bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300",
      shipped: "bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300",
      delivered: "bg-green-100 dark:bg-green-950 text-green-700 dark:text-green-300",
    }
    return colors[status] || "bg-gray-100 text-gray-700"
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

  const filteredOrders = orders.filter(order =>
    order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.email.toLowerCase().includes(searchTerm.toLowerCase())
  )

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent mx-auto mb-4"></div>
          <p className="text-muted-foreground">Chargement...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Header */}
      <header className="bg-card border-b border-border shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <button
                onClick={() => router.back()}
                className="p-2 hover:bg-muted rounded-lg transition"
              >
                <ArrowLeft className="w-5 h-5 text-foreground" />
              </button>
              <div>
                <h1 className="text-2xl font-bold text-foreground">Gestion des Commandes</h1>
                <p className="text-sm text-muted-foreground">{filteredOrders.length} commande(s)</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-3 text-muted-foreground w-5 h-5" />
            <Input
              type="text"
              placeholder="Rechercher par ID, nom ou email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Orders Table */}
        <div className="bg-card rounded-lg shadow border border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-muted/50 border-b border-border">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-foreground">ID Commande</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-foreground">Client</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-foreground">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-foreground">Montant</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-foreground">Statut</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-foreground">Articles</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-foreground">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-muted/50 transition">
                    <td className="px-6 py-4">
                      <p className="font-semibold text-foreground">{order.id}</p>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-medium text-foreground">{order.customer}</p>
                        <p className="text-xs text-muted-foreground">{order.email}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-foreground">
                        {new Date(order.date).toLocaleDateString("fr-FR")}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm font-semibold text-foreground">
                        {order.amount.toLocaleString()} DA
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`text-xs px-3 py-1 rounded-full font-medium ${getStatusColor(order.status)}`}>
                        {getStatusLabel(order.status)}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-foreground">{order.items}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Printer className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredOrders.length === 0 && (
            <div className="p-8 text-center">
              <AlertCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
              <p className="text-muted-foreground">Aucune commande trouvée</p>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
