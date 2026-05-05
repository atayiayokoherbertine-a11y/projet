"use client"

import { useEffect, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Link from "next/link"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { CheckCircle, ShoppingBag, User, Mail, Phone, MapPin } from "lucide-react"

interface UserInfo {
  name: string
  email: string
  phone: string
  city: string
}

export default function WelcomeContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [userInfo, setUserInfo] = useState<UserInfo | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    try {
      const userData = searchParams.get("user")
      if (userData) {
        const decodedUser = JSON.parse(decodeURIComponent(userData))
        setUserInfo(decodedUser)
      }
    } catch (error) {
      console.error("Erreur lors du décodage des données utilisateur:", error)
    } finally {
      setIsLoading(false)
    }
  }, [searchParams])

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

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-2xl">
          <div className="bg-card rounded-lg shadow-lg p-8 border border-border">
            {/* Header avec checkmark */}
            <div className="text-center mb-8">
              <div className="flex justify-center mb-4">
                <div className="relative">
                  <div className="absolute inset-0 bg-accent/20 rounded-full animate-pulse"></div>
                  <CheckCircle className="w-24 h-24 text-accent relative" strokeWidth={1.5} />
                </div>
              </div>
              <h1 className="text-4xl font-bold text-foreground mb-2">Bienvenue, {userInfo?.name}!</h1>
              <p className="text-lg text-muted-foreground">Votre compte a été créé avec succès</p>
            </div>

            {/* Informations du compte */}
            {userInfo && (
              <div className="bg-muted/50 rounded-lg p-6 mb-8 border border-border/50">
                <h2 className="text-lg font-semibold text-foreground mb-4">Informations de votre compte</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-start gap-3">
                    <User className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-sm text-muted-foreground">Nom</p>
                      <p className="text-foreground font-medium">{userInfo.name}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-sm text-muted-foreground">Email</p>
                      <p className="text-foreground font-medium">{userInfo.email}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-sm text-muted-foreground">Téléphone</p>
                      <p className="text-foreground font-medium">{userInfo.phone || "Non renseigné"}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-sm text-muted-foreground">Ville</p>
                      <p className="text-foreground font-medium">{userInfo.city || "Non renseignée"}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Prochaines étapes */}
            <div className="bg-accent/10 rounded-lg p-6 mb-8 border border-accent/30">
              <h2 className="text-lg font-semibold text-foreground mb-4">Prochaines étapes</h2>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <div className="bg-accent text-accent-foreground rounded-full w-6 h-6 flex items-center justify-center text-sm font-semibold flex-shrink-0 mt-0.5">1</div>
                  <div>
                    <p className="text-foreground font-medium">Explorer nos produits</p>
                    <p className="text-sm text-muted-foreground">Découvrez notre catalogue d'équipements électroniques</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="bg-accent text-accent-foreground rounded-full w-6 h-6 flex items-center justify-center text-sm font-semibold flex-shrink-0 mt-0.5">2</div>
                  <div>
                    <p className="text-foreground font-medium">Remplir votre profil</p>
                    <p className="text-sm text-muted-foreground">Complétez vos informations personnelles pour une meilleure expérience</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="bg-accent text-accent-foreground rounded-full w-6 h-6 flex items-center justify-center text-sm font-semibold flex-shrink-0 mt-0.5">3</div>
                  <div>
                    <p className="text-foreground font-medium">Effectuer votre première commande</p>
                    <p className="text-sm text-muted-foreground">Profitez de notre service client de qualité</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Boutons d'action */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Link href="/products" className="block">
                <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                  <ShoppingBag className="w-4 h-4 mr-2" />
                  Commencer les achats
                </Button>
              </Link>
              <Link href="/" className="block">
                <Button variant="outline" className="w-full">
                  Retourner à l'accueil
                </Button>
              </Link>
            </div>

            {/* Message de confirmation */}
            <div className="mt-8 pt-6 border-t border-border">
              <p className="text-center text-muted-foreground text-sm">
                Un email de confirmation a été envoyé à <span className="font-semibold text-foreground">{userInfo?.email}</span>
              </p>
              <p className="text-center text-muted-foreground text-sm mt-2">
                Des questions? Visitez notre <Link href="/contact" className="text-accent hover:text-accent/80 font-semibold">page de contact</Link>
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}