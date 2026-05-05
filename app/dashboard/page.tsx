"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import {
  User,
  Mail,
  LogOut,
  ShoppingBag,
  Heart,
  Settings,
  Clock,
  Package,
  ArrowRight,
} from "lucide-react"

interface UserData {
  email: string
  name: string
  loginTime: string
}

export default function DashboardPage() {
  const router = useRouter()
  const [user, setUser] = useState<UserData | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    try {
      const userData = localStorage.getItem("user")
      if (userData) {
        setUser(JSON.parse(userData))
      } else {
        router.push("/login")
      }
    } catch (error) {
      console.error("Erreur lors de la récupération des données utilisateur:", error)
      router.push("/login")
    } finally {
      setIsLoading(false)
    }
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem("user")
    router.push("/")
  }

  if (isLoading) {
    return (
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1 flex items-center justify-center px-4 py-12">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent mx-auto mb-4"></div>
            <p className="text-muted-foreground">Chargement...</p>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  if (!user) {
    return null
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1 px-4 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-2">Tableau de bord</h1>
            <p className="text-muted-foreground">Bienvenue, {user.name}!</p>
          </div>

          {/* User Info Card */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            <div className="lg:col-span-1">
              <div className="bg-card rounded-lg shadow-lg p-6 border border-border h-full">
                <div className="flex items-center gap-4 mb-6">
                  <div className="bg-accent/20 rounded-full p-3">
                    <User className="w-8 h-8 text-accent" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Utilisateur</p>
                    <p className="text-lg font-semibold text-foreground">{user.name}</p>
                  </div>
                </div>

                <div className="space-y-4 mb-6">
                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Email</p>
                      <p className="text-sm text-foreground break-all">{user.email}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Connecté le</p>
                      <p className="text-sm text-foreground">
                        {new Date(user.loginTime).toLocaleDateString("fr-FR", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-border pt-4 space-y-2">
                  <Link href="/profile" className="block">
                    <Button variant="outline" className="w-full">
                      <Settings className="w-4 h-4 mr-2" />
                      Modifier profil
                    </Button>
                  </Link>
                  <Button
                    variant="destructive"
                    className="w-full"
                    onClick={handleLogout}
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    Déconnexion
                  </Button>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="lg:col-span-2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Link href="/orders" className="block group">
                  <div className="bg-card rounded-lg shadow-lg p-6 border border-border h-full hover:shadow-lg hover:border-accent/50 transition">
                    <div className="flex items-start justify-between mb-4">
                      <div className="bg-blue-100 dark:bg-blue-950 rounded-full p-3">
                        <ShoppingBag className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                      </div>
                      <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-accent transition" />
                    </div>
                    <p className="text-sm text-muted-foreground mb-1">Mes commandes</p>
                    <p className="text-3xl font-bold text-foreground">0</p>
                  </div>
                </Link>

                <Link href="/wishlist" className="block group">
                  <div className="bg-card rounded-lg shadow-lg p-6 border border-border h-full hover:shadow-lg hover:border-accent/50 transition">
                    <div className="flex items-start justify-between mb-4">
                      <div className="bg-red-100 dark:bg-red-950 rounded-full p-3">
                        <Heart className="w-6 h-6 text-red-600 dark:text-red-400" />
                      </div>
                      <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-accent transition" />
                    </div>
                    <p className="text-sm text-muted-foreground mb-1">Mes favoris</p>
                    <p className="text-3xl font-bold text-foreground">0</p>
                  </div>
                </Link>
              </div>
            </div>
          </div>

          {/* Recent Actions */}
          <div className="bg-card rounded-lg shadow-lg p-6 border border-border mb-8">
            <h2 className="text-xl font-semibold text-foreground mb-4">Actions rapides</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Link href="/products" className="block">
                <Button variant="outline" className="w-full">
                  <ShoppingBag className="w-4 h-4 mr-2" />
                  Continuer les achats
                </Button>
              </Link>
              <Link href="/orders" className="block">
                <Button variant="outline" className="w-full">
                  <Package className="w-4 h-4 mr-2" />
                  Voir mes commandes
                </Button>
              </Link>
              <Link href="/contact" className="block">
                <Button variant="outline" className="w-full">
                  <Mail className="w-4 h-4 mr-2" />
                  Contacter support
                </Button>
              </Link>
            </div>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-accent/5 rounded-lg p-6 border border-accent/20">
              <ShoppingBag className="w-8 h-8 text-accent mb-3" />
              <h3 className="font-semibold text-foreground mb-2">Suivi des commandes</h3>
              <p className="text-sm text-muted-foreground">Suivez vos commandes en temps réel et recevez les mises à jour</p>
            </div>

            <div className="bg-accent/5 rounded-lg p-6 border border-accent/20">
              <Heart className="w-8 h-8 text-accent mb-3" />
              <h3 className="font-semibold text-foreground mb-2">Liste d'envies</h3>
              <p className="text-sm text-muted-foreground">Sauvegardez vos produits préférés pour plus tard</p>
            </div>

            <div className="bg-accent/5 rounded-lg p-6 border border-accent/20">
              <Settings className="w-8 h-8 text-accent mb-3" />
              <h3 className="font-semibold text-foreground mb-2">Paramètres</h3>
              <p className="text-sm text-muted-foreground">Gérez vos données et préférences personnelles</p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
