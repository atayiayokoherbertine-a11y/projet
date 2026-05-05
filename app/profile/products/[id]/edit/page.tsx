"use client"

import { useState, useEffect } from "react"
import { useRouter, useParams } from "next/navigation"
import Link from "next/link"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  ArrowLeft,
  Save,
  AlertCircle,
  CheckCircle,
  Package,
} from "lucide-react"

interface PersonalProduct {
  id: string
  userId: string
  name: string
  description?: string
  price: number
  category: string
  stockQuantity: number
  imageUrl?: string
  rating?: number
  createdAt: string
  updatedAt: string
}

export default function EditPersonalProductPage() {
  const router = useRouter()
  const params = useParams()
  const productId = params.id as string

  const [user, setUser] = useState<any>(null)
  const [product, setProduct] = useState<PersonalProduct | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    stockQuantity: "",
    imageUrl: "",
  })
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)

  const categories = [
    "Téléphones",
    "Ordinateurs",
    "Moniteurs",
    "Accessoires",
    "Électroménager",
    "Véhicules",
    "Immobilier",
    "Mode",
    "Sports & Loisirs",
    "Maison & Jardin",
    "Autre"
  ]

  useEffect(() => {
    // Vérifier si l'utilisateur est connecté
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/login")
      return
    }

    const parsedUser = JSON.parse(userData)
    setUser(parsedUser)

    // Récupérer le produit à modifier
    const fetchProduct = async () => {
      try {
        const response = await fetch(`/api/personal-products?userId=${parsedUser.id}`)
        const data = await response.json()

        if (data.success) {
          const foundProduct = data.data.find((p: PersonalProduct) => p.id === productId)
          if (foundProduct) {
            setProduct(foundProduct)
            setFormData({
              name: foundProduct.name,
              description: foundProduct.description || "",
              price: foundProduct.price.toString(),
              category: foundProduct.category,
              stockQuantity: foundProduct.stockQuantity.toString(),
              imageUrl: foundProduct.imageUrl || "",
            })
          } else {
            setMessage({
              type: "error",
              text: "Produit non trouvé ou accès non autorisé.",
            })
          }
        }
      } catch (error) {
        console.error('Error fetching product:', error)
        setMessage({
          type: "error",
          text: "Erreur lors du chargement du produit.",
        })
      } finally {
        setIsLoading(false)
      }
    }

    fetchProduct()
  }, [router, productId])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSaving(true)
    setMessage(null)

    // Validation
    if (!formData.name || !formData.price || !formData.category) {
      setMessage({
        type: "error",
        text: "Veuillez remplir tous les champs obligatoires.",
      })
      setIsSaving(false)
      return
    }

    if (parseFloat(formData.price) <= 0) {
      setMessage({
        type: "error",
        text: "Le prix doit être supérieur à 0.",
      })
      setIsSaving(false)
      return
    }

    try {
      const response = await fetch(`/api/personal-products?id=${productId}&userId=${user.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          description: formData.description,
          price: formData.price,
          category: formData.category,
          stockQuantity: formData.stockQuantity,
          imageUrl: formData.imageUrl,
        }),
      })

      const data = await response.json()

      if (data.success) {
        setMessage({
          type: "success",
          text: "Votre produit a été modifié avec succès !",
        })

        setTimeout(() => {
          router.push("/profile/products")
        }, 1500)
      } else {
        setMessage({
          type: "error",
          text: data.error || "Une erreur s'est produite lors de la modification du produit.",
        })
      }
    } catch (error) {
      setMessage({
        type: "error",
        text: "Une erreur s'est produite lors de la modification du produit.",
      })
    } finally {
      setIsSaving(false)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent mx-auto mb-4"></div>
          <p className="text-muted-foreground">Chargement du produit...</p>
        </div>
      </div>
    )
  }

  if (!user || !product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-foreground mb-2">Produit non trouvé</h2>
          <p className="text-muted-foreground mb-6">
            Le produit que vous cherchez n'existe pas ou vous n'y avez pas accès.
          </p>
          <Link href="/profile/products">
            <Button className="bg-accent hover:bg-accent/90">
              Retour à mes produits
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <Link href="/profile/products">
              <Button variant="outline" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Retour
              </Button>
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Modifier le produit</h1>
              <p className="text-muted-foreground">Mettez à jour les informations de votre produit</p>
            </div>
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
        <form onSubmit={handleSubmit} className="bg-card rounded-lg shadow border border-border p-8">
          <div className="space-y-6">
            {/* Nom du produit */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                Nom du produit *
              </label>
              <Input
                type="text"
                name="name"
                placeholder="Ex: Smartphone Samsung Galaxy S23"
                value={formData.name}
                onChange={handleChange}
                required
                disabled={isSaving}
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                Description
              </label>
              <textarea
                name="description"
                placeholder="Décrivez votre produit en détail (état, caractéristiques, etc.)..."
                value={formData.description}
                onChange={handleChange}
                disabled={isSaving}
                rows={4}
                className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent resize-none"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Prix */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">
                  Prix (DA) *
                </label>
                <Input
                  type="number"
                  name="price"
                  placeholder="Ex: 45000"
                  value={formData.price}
                  onChange={handleChange}
                  required
                  disabled={isSaving}
                  min="0"
                  step="0.01"
                />
              </div>

              {/* Quantité en stock */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">
                  Quantité disponible *
                </label>
                <Input
                  type="number"
                  name="stockQuantity"
                  placeholder="Ex: 1"
                  value={formData.stockQuantity}
                  onChange={handleChange}
                  required
                  disabled={isSaving}
                  min="1"
                />
              </div>

              {/* Catégorie */}
              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-foreground mb-2">
                  Catégorie *
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                  disabled={isSaving}
                  className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                >
                  <option value="">Sélectionner une catégorie</option>
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              {/* URL de l'image */}
              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-foreground mb-2">
                  URL de l'image (optionnel)
                </label>
                <Input
                  type="url"
                  name="imageUrl"
                  placeholder="https://exemple.com/image.jpg"
                  value={formData.imageUrl}
                  onChange={handleChange}
                  disabled={isSaving}
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Ajoutez une photo de votre produit pour attirer plus d'acheteurs
                </p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-8 pt-6 border-t border-border flex gap-4">
            <Button
              type="submit"
              disabled={isSaving}
              className="flex-1 bg-accent hover:bg-accent/90"
            >
              <Save className="w-4 h-4 mr-2" />
              {isSaving ? "Modification en cours..." : "Enregistrer les modifications"}
            </Button>
            <Link href="/profile/products" className="flex-1">
              <Button
                type="button"
                variant="outline"
                disabled={isSaving}
                className="w-full"
              >
                Annuler
              </Button>
            </Link>
          </div>
        </form>
      </main>

      <Footer />
    </div>
  )
}