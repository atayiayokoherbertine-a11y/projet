"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Mail, ArrowLeft, CheckCircle } from "lucide-react"

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!email) {
      setError("Veuillez entrer votre email")
      return
    }

    setIsLoading(true)

    try {
      // Simulated password reset logic
      await new Promise(resolve => setTimeout(resolve, 1500))

      // In production, you would call your API here
      // const response = await fetch('/api/forgot-password', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ email })
      // })

      setSubmitted(true)
    } catch (err) {
      setError("Une erreur s'est produite. Veuillez réessayer.")
      setIsLoading(false)
    }
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          <div className="bg-card rounded-lg shadow-lg p-8 border border-border">
            {!submitted ? (
              <>
                <h1 className="text-3xl font-bold text-foreground mb-2">Mot de passe oublié</h1>
                <p className="text-muted-foreground mb-6">
                  Entrez votre email pour recevoir un lien de réinitialisation
                </p>

                {error && (
                  <div className="bg-red-100 dark:bg-red-950 text-red-800 dark:text-red-200 p-3 rounded-lg mb-4 text-sm">
                    {error}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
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
                        disabled={isLoading}
                      />
                    </div>
                  </div>

                  <p className="text-xs text-muted-foreground">
                    Un lien de réinitialisation sera envoyé à votre adresse email.
                  </p>

                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
                  >
                    {isLoading ? "Envoi en cours..." : "Envoyer le lien"}
                  </Button>
                </form>

                <div className="mt-6 pt-6 border-t border-border">
                  <Link href="/login" className="inline-flex items-center text-accent hover:text-accent/80 transition font-medium">
                    <ArrowLeft size={16} className="mr-2" />
                    Retour à la connexion
                  </Link>
                </div>
              </>
            ) : (
              <>
                <div className="text-center">
                  <div className="flex justify-center mb-4">
                    <div className="relative">
                      <div className="absolute inset-0 bg-accent/20 rounded-full animate-pulse"></div>
                      <CheckCircle className="w-24 h-24 text-accent relative" strokeWidth={1.5} />
                    </div>
                  </div>
                  <h1 className="text-3xl font-bold text-foreground mb-2">Email envoyé!</h1>
                  <p className="text-muted-foreground mb-6">
                    Nous avons envoyé un lien de réinitialisation à
                  </p>
                  <p className="text-lg font-semibold text-foreground mb-8">{email}</p>

                  <div className="bg-muted/50 rounded-lg p-4 mb-6 border border-border">
                    <p className="text-sm text-foreground font-medium mb-2">Instructions :</p>
                    <ul className="text-sm text-muted-foreground space-y-2">
                      <li>1. Vérifiez votre boîte email</li>
                      <li>2. Cliquez sur le lien de réinitialisation</li>
                      <li>3. Créez un nouveau mot de passe</li>
                      <li>4. Reconnectez-vous avec vos identifiants</li>
                    </ul>
                  </div>

                  <p className="text-xs text-muted-foreground mb-6">
                    Le lien expire dans 24 heures. Si vous ne recevez pas d'email, vérifiez votre dossier spam.
                  </p>

                  <Link href="/login" className="inline-block">
                    <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
                      Retour à la connexion
                    </Button>
                  </Link>
                </div>
              </>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
