"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Lock, User, AlertCircle, CheckCircle } from "lucide-react"

export default function AdminLoginPage() {
  const router = useRouter()
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setSuccess("")

    if (!username || !password) {
      setError("Veuillez remplir tous les champs")
      return
    }

    setIsLoading(true)

    try {
      // Simulated admin login - in production, validate against your backend
      await new Promise(resolve => setTimeout(resolve, 1000))

      // Admin credentials (in production, use proper authentication)
      const ADMIN_USERNAME = "admin"
      const ADMIN_PASSWORD = "admin123"

      if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
        setSuccess("Connexion administrateur réussie! Redirection...")
        
        const adminData = {
          username,
          role: "admin",
          loginTime: new Date().toISOString(),
        }
        localStorage.setItem("admin", JSON.stringify(adminData))
        
        setTimeout(() => {
          router.push("/admin/dashboard")
        }, 1500)
      } else {
        setError("Identifiants administrateur invalides")
        setIsLoading(false)
      }
    } catch (err) {
      setError("Une erreur s'est produite. Veuillez réessayer.")
      setIsLoading(false)
    }
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1 flex items-center justify-center px-4 py-12 bg-muted/30">
        <div className="w-full max-w-md">
          <div className="bg-card rounded-lg shadow-2xl p-8 border border-border">
            {/* Header */}
            <div className="text-center mb-8">
              <div className="inline-block bg-accent/20 rounded-full p-4 mb-4">
                <Lock className="w-8 h-8 text-accent" />
              </div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Admin Panel</h1>
              <p className="text-muted-foreground">Accès réservé aux administrateurs</p>
            </div>

            {/* Messages */}
            {error && (
              <div className="bg-red-100 dark:bg-red-950 text-red-800 dark:text-red-200 p-4 rounded-lg mb-4 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <p className="text-sm">{error}</p>
              </div>
            )}

            {success && (
              <div className="bg-green-100 dark:bg-green-950 text-green-800 dark:text-green-200 p-4 rounded-lg mb-4 flex items-start gap-3">
                <CheckCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <p className="text-sm">{success}</p>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Nom d'utilisateur</label>
                <div className="relative">
                  <User size={18} className="absolute left-3 top-3 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="Entrez votre identifiant"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="pl-10"
                    required
                    disabled={isLoading}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Mot de passe</label>
                <div className="relative">
                  <Lock size={18} className="absolute left-3 top-3 text-muted-foreground" />
                  <Input
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10"
                    required
                    disabled={isLoading}
                  />
                </div>
              </div>

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold"
              >
                {isLoading ? "Connexion en cours..." : "Se connecter"}
              </Button>
            </form>

            {/* Demo Info */}
            <div className="mt-6 pt-6 border-t border-border">
              <p className="text-xs text-muted-foreground mb-3 font-semibold">Identifiants de démonstration :</p>
              <div className="space-y-2 text-xs text-muted-foreground">
                <p><span className="text-foreground font-medium">Utilisateur :</span> admin</p>
                <p><span className="text-foreground font-medium">Mot de passe :</span> admin123</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
