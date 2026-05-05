"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ArrowLeft, Save } from "lucide-react"

function AjouterProduit() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    category: "smartphones",
    stockQuantity: "",
    imageUrl: ""
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setSuccess(false)
    setLoading(true)

    try {
      // Récupérer l'utilisateur depuis localStorage
      const userDataStr = localStorage.getItem('user')
      if (!userDataStr) {
        setError("Vous devez être connecté")
        setLoading(false)
        return
      }

      const userData = JSON.parse(userDataStr)
      
      console.log('User data from localStorage:', userData)
      console.log('User ID to send:', userData.id)
      
      if (!userData.id) {
        setError("ID utilisateur non trouvé")
        setLoading(false)
        return
      }

      // Valider les champs
      if (!formData.name || !formData.price || !formData.category) {
        setError("Veuillez remplir tous les champs requis")
        setLoading(false)
        return
      }

      const response = await fetch('/api/products/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          description: formData.description,
          price: parseFloat(formData.price),
          category: formData.category,
          stockQuantity: parseInt(formData.stockQuantity) || 0,
          imageUrl: formData.imageUrl || null,
          userId: userData.id
        }),
      })

      const data = await response.json()
      console.log('Product creation response:', data)

      if (response.ok && data.success) {
        console.log('Product created successfully:', data.product)
        setSuccess(true)
        // Rediriger après 1.5 secondes
        setTimeout(() => {
          router.push("/vendeur/produits")
        }, 1500)
      } else {
        setError(data.error || "Erreur lors de la création du produit")
      }
    } catch (err) {
      setError("Une erreur s'est produite. Veuillez réessayer.")
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1 max-w-2xl mx-auto px-4 py-8 w-full">
        <div className="mb-8">
          <Link href="/vendeur/produits" className="flex items-center gap-2 text-accent hover:text-accent/80 transition mb-4">
            <ArrowLeft size={18} />
            Retour à mes produits
          </Link>
          <h1 className="text-4xl font-bold text-foreground mb-2">Ajouter un produit</h1>
          <p className="text-muted-foreground">Créez un nouveau produit pour votre boutique</p>
        </div>

        <div className="bg-card rounded-lg shadow-lg p-8 border border-border">
          {error && (
            <div className="bg-red-100 border border-red-300 text-red-800 p-4 rounded-lg mb-6">
              {error}
            </div>
          )}

          {success && (
            <div className="bg-green-100 border border-green-300 text-green-800 p-4 rounded-lg mb-6">
              ✓ Produit créé avec succès ! Redirection en cours...
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Nom du produit */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Nom du produit *</label>
              <Input
                type="text"
                name="name"
                placeholder="Ex: iPhone 15 Pro"
                value={formData.name}
                onChange={handleChange}
                required
                disabled={loading}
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
                disabled={loading}
                className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
              >
                <option value="smartphones">Smartphones</option>
                <option value="ordinateurs">Ordinateurs</option>
                <option value="accessoires">Accessoires</option>
                <option value="tv">Téléviseurs</option>
                <option value="audio">Audio</option>
                <option value="gaming">Gaming</option>
                <option value="photographie">Photographie</option>
                <option value="autre">Autre</option>
                <option value="electricite">Electricite</option>
                <option value="electromenager">Electromenager</option>
                 <option value="capteur">Capteur</option>
              </select>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Description</label>
              <textarea
                name="description"
                placeholder="Décrivez votre produit en détail..."
                value={formData.description}
                onChange={handleChange}
                disabled={loading}
                rows={4}
                className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>

            {/* Grille Prix et Stock */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Prix (FC) *</label>
                <Input
                  type="number"
                  name="price"
                  placeholder="Ex: 50000"
                  value={formData.price}
                  onChange={handleChange}
                  required
                  disabled={loading}
                  step="1000"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Stock</label>
                <Input
                  type="number"
                  name="stockQuantity"
                  placeholder="Ex: 10"
                  value={formData.stockQuantity}
                  onChange={handleChange}
                  disabled={loading}
                  min="0"
                />
              </div>
            </div>

            {/* URL Image */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">URL de l'image</label>
              <Input
                type="url"
                name="imageUrl"
                placeholder="https://example.com/image.jpg"
                value={formData.imageUrl}
                onChange={handleChange}
                disabled={loading}
              />
            </div>

            {/* Boutons */}
            <div className="flex gap-3 pt-4">
              <Button
                type="submit"
                disabled={loading}
                className="flex-1 bg-accent hover:bg-accent/90 text-accent-foreground"
              >
                <Save size={18} className="mr-2" />
                {loading ? "Création en cours..." : "Ajouter le produit"}
              </Button>
              <Button
                type="button"
                variant="outline"
                disabled={loading}
                className="flex-1"
                onClick={() => router.back()}
              >
                Annuler
              </Button>
            </div>
          </form>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default AjouterProduit
