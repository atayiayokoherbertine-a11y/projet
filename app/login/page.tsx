"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Mail, Lock, ArrowRight, AlertCircle } from "lucide-react"
import { useAuth } from "@/components/auth-context"

export default function LoginPage() {
  const router = useRouter()
  const { login, logout, user, isLoading } = useAuth()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoadingForm, setIsLoadingForm] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  const handleLogout = () => {
    logout()
    setSuccess("Vous avez été déconnecté avec succès")
    setTimeout(() => {
      router.push('/')
    }, 1500)
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setSuccess("")

    if (!email || !password) {
      setError("Veuillez remplir tous les champs")
      return
    }

    setIsLoadingForm(true)

    try {
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      })

      const data = await response.json()

      if (response.ok && data.success) {
        // Utiliser le contexte d'authentification
        const userData = {
          ...data.user,
          loginTime: new Date().toISOString(),
        }
        
        login(userData)
        
        setSuccess("Connexion réussie! Redirection en cours...")

        // Redirect with a small delay
        setTimeout(() => {
          const role = userData.role || 'USER'
          if (role === 'SELLER' || role === 'ADMIN') {
            window.location.href = "/vendeur/produits"
          } else {
            window.location.href = "/dashboard"
          }
        }, 200)
      } else {
        setError(data.error || "Email ou mot de passe incorrect")
        setIsLoadingForm(false)
      }
    } catch (err) {
      setError("Une erreur s'est produite. Veuillez réessayer.")
      setIsLoadingForm(false)
    }
  }

  console.log('LoginPage - user:', user)
  console.log('LoginPage - isLoading:', isLoading)

  if (isLoading) {
    return (
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-accent mx-auto mb-4"></div>
            <p className="text-muted-foreground">Chargement...</p>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  if (user && user.email) {
    console.log('Utilisateur connecté détecté:', user)
    return (
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1 flex items-center justify-center px-4 py-12">
          <div className="w-full max-w-md">
            <div className="bg-card rounded-lg shadow-lg p-8 border border-border text-center">
              <h1 className="text-3xl font-bold text-foreground mb-2">Vous êtes connecté</h1>
              <p className="text-muted-foreground mb-6">
                Bienvenue <strong>{user.name}</strong> ! Cliquez sur "Se déconnecter" pour vous déconnecter.
              </p>

              {success && (
                <div className="bg-green-100 dark:bg-green-950 text-green-800 dark:text-green-200 p-4 rounded-lg mb-4 flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
                  <p className="text-sm">{success}</p>
                </div>
              )}

              <div className="space-y-4">
                <Button
                  onClick={handleLogout}
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3"
                >
                  🚪 Se déconnecter
                </Button>

                <Button
                  onClick={() => router.push('/dashboard')}
                  variant="outline"
                  className="w-full py-3"
                >
                  📊 Aller au tableau de bord
                </Button>
              </div>
            </div>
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
        <div className="w-full max-w-md">
          <div className="bg-card rounded-lg shadow-lg p-8 border border-border">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-foreground mb-2">Connexion</h1>
              <p className="text-muted-foreground">Connectez-vous à votre compte Smart Electro</p>
            </div>

            {error && (
              <div className="bg-red-100 dark:bg-red-950 text-red-800 dark:text-red-200 p-4 rounded-lg mb-4 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <p className="text-sm">{error}</p>
              </div>
            )}

            {success && (
              <div className="bg-green-100 dark:bg-green-950 text-green-800 dark:text-green-200 p-4 rounded-lg mb-4 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <p className="text-sm">{success}</p>
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Email</label>
                <div className="relative">
                  <Mail size={18} className="absolute left-3 top-3 text-muted-foreground" />
                  <Input
                    type="email"
                    placeholder="votre@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10"
                    required
                    disabled={isLoadingForm}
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
                    disabled={isLoadingForm}
                  />
                </div>
              </div>

              <div className="flex justify-between items-center text-sm">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="rounded border-border" disabled={isLoadingForm} />
                  <span className="text-foreground hover:text-accent transition">Se souvenir de moi</span>
                </label>
                <Link href="/forgot-password" className="text-accent hover:text-accent/80 transition font-medium">
                  Mot de passe oublié?
                </Link>
              </div>

              <Button
                type="submit"
                disabled={isLoadingForm}
                className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
              >
                {isLoadingForm ? "Connexion en cours..." : "Se connecter"}
                <ArrowRight size={16} className="ml-2" />
              </Button>
            </form>

            <div className="mt-6 pt-6 border-t border-border">
              <p className="text-center text-muted-foreground">
                Pas encore de compte?{" "}
                <Link href="/register" className="text-accent hover:text-accent/80 transition font-semibold">
                  S'inscrire maintenant
                </Link>
              </p>
            </div>

            <div className="mt-6 pt-6 border-t border-border">
              <p className="text-center text-xs text-muted-foreground">
                Pour tester, utilisez n'importe quel email avec un mot de passe de 6+ caractères
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
