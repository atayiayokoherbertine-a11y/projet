"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { X, Upload, Image as ImageIcon } from "lucide-react"

interface AnnonceFormProps {
  annonce?: any
  onClose: () => void
  onSave: () => void
  sellerId: string
}

const CATEGORIES = [
  "Électronique",
  "Électroménager", 
  "Outillage",
  "Matériaux",
  "Services",
  "Autres"
]

export default function AnnonceForm({ annonce, onClose, onSave, sellerId }: AnnonceFormProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    title: annonce?.title || "",
    description: annonce?.description || "",
    imageUrl: annonce?.imageUrl || "",
    price: annonce?.price || "",
    category: annonce?.category || "",
    location: annonce?.location || "",
    contactInfo: annonce?.contactInfo || "",
    expiresAt: annonce?.expiresAt ? new Date(annonce.expiresAt).toISOString().split('T')[0] : "",
    status: annonce?.status || "active"
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const url = annonce ? `/api/annonces?id=${annonce.id}` : '/api/annonces'
      const method = annonce ? 'PUT' : 'POST'
      
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          sellerId,
          price: formData.price ? parseFloat(formData.price) : null
        }),
      })

      if (response.ok) {
        onSave()
        onClose()
      } else {
        const error = await response.json()
        alert(error.error || 'Erreur lors de la sauvegarde')
      }
    } catch (err) {
      console.error('Error saving annonce:', err)
      alert('Erreur de connexion')
    } finally {
      setIsLoading(false)
    }
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      // Pour l'instant, simulons l'upload avec une URL placeholder
      // Dans une vraie application, vous uploaderiez le fichier vers un service de stockage
      setFormData({
        ...formData,
        imageUrl: `/placeholder-annonce-${Date.now()}.jpg`
      })
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-card rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <CardHeader className="flex flex-row items-center justify-between pb-4">
          <CardTitle>{annonce ? 'Modifier l\'annonce' : 'Nouvelle annonce'}</CardTitle>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
          >
            <X size={20} />
          </Button>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Image Upload */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Image de l'annonce
              </label>
              <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
                {formData.imageUrl ? (
                  <div className="relative">
                    <img
                      src={formData.imageUrl}
                      alt="Preview"
                      className="w-full h-48 object-cover rounded-lg mb-4"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement
                        target.src = "/placeholder.svg"
                      }}
                    />
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setFormData({...formData, imageUrl: ""})}
                      className="absolute top-2 right-2"
                    >
                      <X size={16} />
                    </Button>
                  </div>
                ) : (
                  <div>
                    <ImageIcon size={48} className="mx-auto text-muted-foreground mb-4" />
                    <p className="text-muted-foreground mb-4">
                      Cliquez pour uploader une image
                    </p>
                  </div>
                )}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                  id="image-upload"
                />
                <label htmlFor="image-upload">
                  <Button type="button" variant="outline" className="cursor-pointer">
                    <Upload size={16} className="mr-2" />
                    Choisir une image
                  </Button>
                </label>
              </div>
            </div>

            {/* Title */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Titre de l'annonce *
              </label>
              <Input
                type="text"
                placeholder="Ex: Promotion sur les câbles électriques"
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                required
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Description *
              </label>
              <textarea
                placeholder="Décrivez votre annonce en détail..."
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground resize-none"
                rows={4}
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Price */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Prix (FCFA)
                </label>
                <Input
                  type="number"
                  placeholder="25000"
                  value={formData.price}
                  onChange={(e) => setFormData({...formData, price: e.target.value})}
                  min="0"
                />
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Catégorie
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({...formData, category: e.target.value})}
                  className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
                >
                  <option value="">Sélectionner une catégorie</option>
                  {CATEGORIES.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Location */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Localisation
              </label>
              <Input
                type="text"
                placeholder="Lomé, Togo"
                value={formData.location}
                onChange={(e) => setFormData({...formData, location: e.target.value})}
              />
            </div>

            {/* Contact Info */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Informations de contact
              </label>
              <Input
                type="text"
                placeholder="Téléphone ou email pour contacter"
                value={formData.contactInfo}
                onChange={(e) => setFormData({...formData, contactInfo: e.target.value})}
              />
            </div>

            {/* Expires At */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Date d'expiration
              </label>
              <Input
                type="date"
                value={formData.expiresAt}
                onChange={(e) => setFormData({...formData, expiresAt: e.target.value})}
                min={new Date().toISOString().split('T')[0]}
              />
            </div>

            {/* Status (only for editing) */}
            {annonce && (
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Statut
                </label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({...formData, status: e.target.value})}
                  className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
            )}

            {/* Actions */}
            <div className="flex gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                className="flex-1"
              >
                Annuler
              </Button>
              <Button
                type="submit"
                disabled={isLoading}
                className="flex-1 bg-accent hover:bg-accent/90 text-accent-foreground"
              >
                {isLoading ? 'Sauvegarde...' : (annonce ? 'Mettre à jour' : 'Créer')}
              </Button>
            </div>
          </form>
        </CardContent>
      </div>
    </div>
  )
}
