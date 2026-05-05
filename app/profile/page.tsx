"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  User,
  Mail,
  Phone,
  MapPin,
  ArrowLeft,
  Save,
  AlertCircle,
  CheckCircle,
  Package,
} from "lucide-react"

interface UserData {
  email: string
  name: string
  loginTime: string
}

interface ProfileData {
  name: string
  email: string
  phone: string
  city: string
  address: string
  zipCode: string
}

export default function ProfilePage() {
  const router = useRouter()
  const [user, setUser] = useState<UserData | null>(null)
  const [profileData, setProfileData] = useState<ProfileData>({
    name: "",
    email: "",
    phone: "",
    city: "",
    address: "",
    zipCode: "",
  })
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)

  useEffect(() => {
    try {
      const userData = localStorage.getItem("user")
      if (userData) {
        const parsedUser = JSON.parse(userData)
        setUser(parsedUser)
        
        // Load profile data from localStorage if exists
        const profileDataStr = localStorage.getItem("userProfile")
        if (profileDataStr) {
          setProfileData(JSON.parse(profileDataStr))
        } else {
          setProfileData(prev => ({
            ...prev,
            name: parsedUser.name,
            email: parsedUser.email,
          }))
        }
      } else {
        router.push("/login")
      }
    } catch (error) {
      console.error("Erreur lors du chargement du profil:", error)
      router.push("/login")
    } finally {
      setIsLoading(false)
    }
  }, [router])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setProfileData(prev => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSaving(true)
    setMessage(null)

    try {
      // Simulated save
      await new Promise(resolve => setTimeout(resolve, 1000))

      // In production, you would call your API here
      localStorage.setItem("userProfile", JSON.stringify(profileData))

      setMessage({
        type: "success",
        text: "Profil mis à jour avec succès!",
      })

      setTimeout(() => {
        setMessage(null)
      }, 3000)
    } catch (error) {
      setMessage({
        type: "error",
        text: "Une erreur s'est produite lors de la sauvegarde.",
      })
    } finally {
      setIsSaving(false)
    }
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

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1 px-4 py-12">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-4 mb-6">
              <button
                onClick={() => router.back()}
                className="p-2 hover:bg-muted rounded-lg transition"
              >
                <ArrowLeft className="w-5 h-5 text-foreground" />
              </button>
              <div>
                <h1 className="text-3xl font-bold text-foreground">Mon Profil</h1>
                <p className="text-muted-foreground">Gérez votre compte et vos produits</p>
              </div>
            </div>

            {/* Navigation Tabs */}
            <div className="flex gap-1 p-1 bg-muted rounded-lg">
              <Link href="/profile">
                <button className="px-4 py-2 rounded-md text-sm font-medium bg-background text-foreground shadow-sm">
                  Informations personnelles
                </button>
              </Link>
              <Link href="/profile/products">
                <button className="px-4 py-2 rounded-md text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-background/50 transition-colors flex items-center gap-2">
                  <Package className="w-4 h-4" />
                  Mes produits
                </button>
              </Link>
            </div>
          </div>

          {/* Messages */}
          {message && (
            <div
              className={`p-4 rounded-lg mb-6 flex items-start gap-3 ${
                message.type === "success"
                  ? "bg-green-100 dark:bg-green-950 text-green-800 dark:text-green-200 border border-green-300 dark:border-green-700"
                  : "bg-red-100 dark:bg-red-950 text-red-800 dark:text-red-200 border border-red-300 dark:border-red-700"
              }`}
            >
              {message.type === "success" ? (
                <CheckCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
              ) : (
                <AlertCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
              )}
              <p className="text-sm">{message.text}</p>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSave} className="bg-card rounded-lg shadow-lg p-8 border border-border">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Nom */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Nom complet</label>
                <div className="relative">
                  <User size={18} className="absolute left-3 top-3 text-muted-foreground" />
                  <Input
                    type="text"
                    name="name"
                    placeholder="Jean Dupont"
                    value={profileData.name}
                    onChange={handleChange}
                    className="pl-10"
                    required
                    disabled={isSaving}
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Email</label>
                <div className="relative">
                  <Mail size={18} className="absolute left-3 top-3 text-muted-foreground" />
                  <Input
                    type="email"
                    name="email"
                    placeholder="votre@email.com"
                    value={profileData.email}
                    onChange={handleChange}
                    className="pl-10"
                    required
                    disabled={isSaving}
                  />
                </div>
              </div>

              {/* Téléphone */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Téléphone</label>
                <div className="relative">
                  <Phone size={18} className="absolute left-3 top-3 text-muted-foreground" />
                  <Input
                    type="tel"
                    name="phone"
                    placeholder="+228 XX XX XXXX"
                    value={profileData.phone}
                    onChange={handleChange}
                    className="pl-10"
                    disabled={isSaving}
                  />
                </div>
              </div>

              {/* Ville */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Ville</label>
                <div className="relative">
                  <MapPin size={18} className="absolute left-3 top-3 text-muted-foreground" />
                  <Input
                    type="text"
                    name="city"
                    placeholder="Anéhocré, Togo"
                    value={profileData.city}
                    onChange={handleChange}
                    className="pl-10"
                    disabled={isSaving}
                  />
                </div>
              </div>

              {/* Adresse */}
              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-foreground mb-2">Adresse</label>
                <div className="relative">
                  <MapPin size={18} className="absolute left-3 top-3 text-muted-foreground" />
                  <Input
                    type="text"
                    name="address"
                    placeholder="123 Rue de l'exemple"
                    value={profileData.address}
                    onChange={handleChange}
                    className="pl-10"
                    disabled={isSaving}
                  />
                </div>
              </div>

              {/* Code postal */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Code postal</label>
                <Input
                  type="text"
                  name="zipCode"
                  placeholder="00000"
                  value={profileData.zipCode}
                  onChange={handleChange}
                  disabled={isSaving}
                />
              </div>
            </div>

            {/* Buttons */}
            <div className="mt-8 pt-6 border-t border-border flex gap-4">
              <Button
                type="submit"
                disabled={isSaving}
                className="flex-1 bg-accent hover:bg-accent/90 text-accent-foreground"
              >
                <Save className="w-4 h-4 mr-2" />
                {isSaving ? "Sauvegarde en cours..." : "Enregistrer les modifications"}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => router.back()}
                disabled={isSaving}
              >
                Annuler
              </Button>
            </div>
          </form>

          {/* Info box */}
          <div className="mt-6 bg-accent/5 rounded-lg p-4 border border-accent/20">
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">Besoin de changer votre mot de passe?</span>{" "}
              Rendez-vous sur la page
              <button
                onClick={() => router.push("/forgot-password")}
                className="text-accent hover:text-accent/80 font-semibold ml-1"
              >
                réinitialisation du mot de passe
              </button>
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
