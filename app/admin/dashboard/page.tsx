"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import {
  BarChart3,
  Package,
  ShoppingCart,
  Users,
  LogOut,
  Settings,
  TrendingUp,
  ArrowRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"

interface AdminData {
  username: string
  role: string
  loginTime: string
}

interface DashboardStats {
  totalProducts: number
  totalOrders: number
  totalUsers: number
  totalRevenue: number
}

export default function AdminDashboard() {
  const router = useRouter()
  const [admin, setAdmin] = useState<AdminData | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [stats] = useState<DashboardStats>({
    totalProducts: 45,
    totalOrders: 128,
    totalUsers: 256,
    totalRevenue: 45000,
  })

  useEffect(() => {
    try {
      const adminData = localStorage.getItem("admin")
      if (adminData) {
        setAdmin(JSON.parse(adminData))
      } else {
        router.push("/admin/login")
      }
    } catch (error) {
      console.error("Erreur lors du chargement des données admin:", error)
      router.push("/admin/login")
    } finally {
      setIsLoading(false)
    }
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem("admin")
    router.push("/admin/login")
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-muted/50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent mx-auto mb-4"></div>
          <p className="text-muted-foreground">Chargement du tableau de bord...</p>
        </div>
      </div>
    )
  }

  if (!admin) {
    return null
  }

  const menuItems = [
    {
      title: "Produits",
      description: "Gérer les produits",
      icon: Package,
      href: "/admin/products",
      color: "bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400",
    },
    {
      title: "Commandes",
      description: "Voir les commandes",
      icon: ShoppingCart,
      href: "/admin/orders",
      color: "bg-green-100 dark:bg-green-950 text-green-600 dark:text-green-400",
    },
    {
      title: "Utilisateurs",
      description: "Gérer les utilisateurs",
      icon: Users,
      href: "/admin/users",
      color: "bg-purple-100 dark:bg-purple-950 text-purple-600 dark:text-purple-400",
    },
    {
      title: "Statistiques",
      description: "Voir les rapports",
      icon: BarChart3,
      href: "/admin/analytics",
      color: "bg-orange-100 dark:bg-orange-950 text-orange-600 dark:text-orange-400",
    },
  ]

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Header */}
      <header className="bg-card border-b border-border shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Admin Panel</h1>
              <p className="text-sm text-muted-foreground">Bienvenue, {admin.username}</p>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/admin/settings">
                <Button variant="outline" size="sm">
                  <Settings className="w-4 h-4 mr-2" />
                  Paramètres
                </Button>
              </Link>
              <Button
                variant="destructive"
                size="sm"
                onClick={handleLogout}
              >
                <LogOut className="w-4 h-4 mr-2" />
                Déconnexion
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-card rounded-lg shadow p-6 border border-border hover:shadow-lg transition">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Produits</p>
                <p className="text-3xl font-bold text-foreground">{stats.totalProducts}</p>
              </div>
              <div className="bg-blue-100 dark:bg-blue-950 rounded-full p-3">
                <Package className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
            </div>
            <p className="text-xs text-green-600 dark:text-green-400 mt-2 flex items-center gap-1">
              <TrendingUp className="w-3 h-3" />
              +5% ce mois
            </p>
          </div>

          <div className="bg-card rounded-lg shadow p-6 border border-border hover:shadow-lg transition">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Commandes</p>
                <p className="text-3xl font-bold text-foreground">{stats.totalOrders}</p>
              </div>
              <div className="bg-green-100 dark:bg-green-950 rounded-full p-3">
                <ShoppingCart className="w-6 h-6 text-green-600 dark:text-green-400" />
              </div>
            </div>
            <p className="text-xs text-green-600 dark:text-green-400 mt-2 flex items-center gap-1">
              <TrendingUp className="w-3 h-3" />
              +12% ce mois
            </p>
          </div>

          <div className="bg-card rounded-lg shadow p-6 border border-border hover:shadow-lg transition">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Utilisateurs</p>
                <p className="text-3xl font-bold text-foreground">{stats.totalUsers}</p>
              </div>
              <div className="bg-purple-100 dark:bg-purple-950 rounded-full p-3">
                <Users className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              </div>
            </div>
            <p className="text-xs text-green-600 dark:text-green-400 mt-2 flex items-center gap-1">
              <TrendingUp className="w-3 h-3" />
              +8% ce mois
            </p>
          </div>

          <div className="bg-card rounded-lg shadow p-6 border border-border hover:shadow-lg transition">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Revenu</p>
                <p className="text-3xl font-bold text-foreground">{stats.totalRevenue.toLocaleString()} DA</p>
              </div>
              <div className="bg-orange-100 dark:bg-orange-950 rounded-full p-3">
                <TrendingUp className="w-6 h-6 text-orange-600 dark:text-orange-400" />
              </div>
            </div>
            <p className="text-xs text-green-600 dark:text-green-400 mt-2 flex items-center gap-1">
              <TrendingUp className="w-3 h-3" />
              +15% ce mois
            </p>
          </div>
        </div>

        {/* Menu Items */}
        <div>
          <h2 className="text-xl font-bold text-foreground mb-6">Gestion</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {menuItems.map((item) => {
              const Icon = item.icon
              return (
                <Link key={item.href} href={item.href}>
                  <div className="bg-card rounded-lg shadow p-6 border border-border hover:shadow-lg hover:border-accent/50 transition cursor-pointer h-full">
                    <div className={`${item.color} rounded-full p-3 w-fit mb-4`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-1">{item.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{item.description}</p>
                    <div className="flex items-center text-accent text-sm font-medium">
                      Gérer
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="mt-8 bg-card rounded-lg shadow p-6 border border-border">
          <h2 className="text-xl font-bold text-foreground mb-4">Activité récente</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between py-3 border-b border-border">
              <div>
                <p className="text-foreground font-medium">Nouvelle commande reçue</p>
                <p className="text-xs text-muted-foreground">Commandeur #COM-2024-001</p>
              </div>
              <span className="text-xs bg-green-100 dark:bg-green-950 text-green-700 dark:text-green-300 px-2 py-1 rounded">
                À l'instant
              </span>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-border">
              <div>
                <p className="text-foreground font-medium">Nouvel utilisateur inscrit</p>
                <p className="text-xs text-muted-foreground">jean.dupont@email.com</p>
              </div>
              <span className="text-xs bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 px-2 py-1 rounded">
                Il y a 2 heures
              </span>
            </div>
            <div className="flex items-center justify-between py-3">
              <div>
                <p className="text-foreground font-medium">Stock mis à jour</p>
                <p className="text-xs text-muted-foreground">Produit: Smartphone X12</p>
              </div>
              <span className="text-xs bg-orange-100 dark:bg-orange-950 text-orange-700 dark:text-orange-300 px-2 py-1 rounded">
                Il y a 4 heures
              </span>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
