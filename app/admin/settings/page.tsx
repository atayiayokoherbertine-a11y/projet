"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft, Save, AlertCircle, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function AdminSettingsPage() {
  const router = useRouter()
  const [settings, setSettings] = useState({
    siteName: "Smart Electro",
    siteEmail: "contact@smartelectro.com",
    taxRate: "19",
    shippingCost: "2500",
    currency: "DA",
  })
  const [isSaving, setIsSaving] = useState(false)
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setSettings(prev => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSaving(true)
    setMessage(null)

    try {
      await new Promise(resolve => setTimeout(resolve, 1000))

      // Save settings to localStorage
      localStorage.setItem("siteSettings", JSON.stringify(settings))

      setMessage({
        type: "success",
        text: "Paramètres mis à jour avec succès!",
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

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Header */}
      <header className="bg-card border-b border-border shadow">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => router.back()}
              className="p-2 hover:bg-muted rounded-lg transition"
            >
              <ArrowLeft className="w-5 h-5 text-foreground" />
            </button>
            <h1 className="text-2xl font-bold text-foreground">Paramètres du site</h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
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

        {/* General Settings */}
        <form onSubmit={handleSave} className="space-y-6">
          <div className="bg-card rounded-lg shadow border border-border p-8">
            <h2 className="text-xl font-bold text-foreground mb-6">Informations générales</h2>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Nom du site</label>
                <Input
                  type="text"
                  name="siteName"
                  value={settings.siteName}
                  onChange={handleChange}
                  disabled={isSaving}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Email du contact</label>
                <Input
                  type="email"
                  name="siteEmail"
                  value={settings.siteEmail}
                  onChange={handleChange}
                  disabled={isSaving}
                />
              </div>
            </div>
          </div>

          {/* Financial Settings */}
          <div className="bg-card rounded-lg shadow border border-border p-8">
            <h2 className="text-xl font-bold text-foreground mb-6">Paramètres financiers</h2>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Devise</label>
                <select
                  name="currency"
                  value={settings.currency}
                  onChange={handleChange}
                  disabled={isSaving}
                  className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                >
                  <option value="DA">Dinar Algérien (DA)</option>
                  <option value="USD">Dollar Américain (USD)</option>
                  <option value="EUR">Euro (EUR)</option>
                  <option value="XOF">Franc CFA (XOF)</option>
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Taux TVA (%)</label>
                  <Input
                    type="number"
                    name="taxRate"
                    value={settings.taxRate}
                    onChange={handleChange}
                    step="0.1"
                    disabled={isSaving}
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Frais de livraison (DA)</label>
                  <Input
                    type="number"
                    name="shippingCost"
                    value={settings.shippingCost}
                    onChange={handleChange}
                    disabled={isSaving}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-4">
            <Button
              type="submit"
              disabled={isSaving}
              className="flex-1 bg-accent hover:bg-accent/90 text-accent-foreground"
            >
              <Save className="w-4 h-4 mr-2" />
              {isSaving ? "Sauvegarde en cours..." : "Enregistrer les paramètres"}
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

        {/* Danger Zone */}
        <div className="mt-8 bg-red-50 dark:bg-red-950/20 rounded-lg shadow border border-red-200 dark:border-red-800 p-8">
          <h2 className="text-xl font-bold text-red-700 dark:text-red-400 mb-4">Zone dangereuse</h2>
          <p className="text-sm text-red-600 dark:text-red-300 mb-4">
            Ces actions sont irréversibles. Soyez prudent.
          </p>
          <Button variant="destructive" disabled>
            Réinitialiser tous les paramètres
          </Button>
        </div>
      </main>
    </div>
  )
}
