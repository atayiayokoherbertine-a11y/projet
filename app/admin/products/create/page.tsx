"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft, Save, AlertCircle, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function CreateProductPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    stock: "",
    image: "",
  })
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)

  const categories = ["Téléphones", "Ordinateurs", "Moniteurs", "Accessoires", "Autre"]

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setMessage(null)

    try {
      const response = await fetch('/api/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          description: formData.description,
          price: formData.price,
          category: formData.category,
          stockQuantity: formData.stock,
          imageUrl: formData.image,
        }),
      })

      const data = await response.json()

      if (data.success) {
        setMessage({
          type: "success",
          text: "Produit créé avec succès!",
        })

        setTimeout(() => {
          router.push("/admin/products")
        }, 1500)
      } else {
        setMessage({
          type: "error",
          text: data.error || "Une erreur s'est produite lors de la création du produit.",
        })
      }
    } catch (error) {
      setMessage({
        type: "error",
        text: "Une erreur s'est produite lors de la création du produit.",
      })
    } finally {
      setIsLoading(false)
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
            <h1 className="text-2xl font-bold text-foreground">Créer un nouveau produit</h1>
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

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-card rounded-lg shadow border border-border p-8">
          <div className="space-y-6">
            {/* Nom */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Nom du produit *</label>
              <Input
                type="text"
                name="name"
                placeholder="Ex: Smartphone X12"
                value={formData.name}
                onChange={handleChange}
                required
                disabled={isLoading}
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Description</label>
              <textarea
                name="description"
                placeholder="Description détaillée du produit..."
                value={formData.description}
                onChange={handleChange}
                disabled={isLoading}
                rows={4}
                className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Prix */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Prix (DA) *</label>
                <Input
                  type="number"
                  name="price"
                  placeholder="Ex: 45000"
                  value={formData.price}
                  onChange={handleChange}
                  required
                  disabled={isLoading}
                />
              </div>

              {/* Stock */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Stock *</label>
                <Input
                  type="number"
                  name="stock"
                  placeholder="Ex: 15"
                  value={formData.stock}
                  onChange={handleChange}
                  required
                  disabled={isLoading}
                />
              </div>

              {/* Catégorie */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Catégorie *</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                  disabled={isLoading}
                  className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                >
                  <option value="">Sélectionner une catégorie</option>
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              {/* Image URL */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">URL de l'image</label>
                <Input
                  type="url"
                  name="image"
                  placeholder="https://exemple.com/image.jpg"
                  value={formData.image}
                  onChange={handleChange}
                  disabled={isLoading}
                />
              </div>
            </div>
          </div>

          {/* Buttons */}
          <div className="mt-8 pt-6 border-t border-border flex gap-4">
            <Button
              type="submit"
              disabled={isLoading}
              className="flex-1 bg-accent hover:bg-accent/90 text-accent-foreground"
            >
              <Save className="w-4 h-4 mr-2" />
              {isLoading ? "Création en cours..." : "Créer le produit"}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => router.back()}
              disabled={isLoading}
            >
              Annuler
            </Button>
          </div>
        </form>
      </main>
    </div>
  )
}
