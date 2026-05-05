"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Plus, 
  Edit, 
  Trash2, 
  Eye, 
  Search, 
  Filter,
  Calendar,
  MapPin,
  Phone,
  Mail,
  Image as ImageIcon
} from "lucide-react"
import { useAuth } from "@/components/auth-context"
import AnnonceForm from "@/components/annonce-form"

interface Annonce {
  id: string
  title: string
  description: string
  imageUrl: string
  price: number | null
  category: string
  location: string
  contactInfo: string
  status: 'active' | 'inactive' | 'expired'
  expiresAt: string
  createdAt: string
  updatedAt: string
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

const STATUS_COLORS = {
  active: "bg-green-100 text-green-800",
  inactive: "bg-yellow-100 text-yellow-800", 
  expired: "bg-red-100 text-red-800"
}

const STATUS_LABELS = {
  active: "Active",
  inactive: "Inactive",
  expired: "Expirée"
}

export default function AnnoncesPage() {
  const { user } = useAuth()
  const [annonces, setAnnonces] = useState<Annonce[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("")
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [editingAnnonce, setEditingAnnonce] = useState<Annonce | null>(null)

  useEffect(() => {
    fetchAnnonces()
  }, [])

  const fetchAnnonces = async () => {
    try {
      setIsLoading(true)
      const response = await fetch(`/api/annonces?sellerId=${user?.id}`)
      const data = await response.json()

      if (data.success) {
        setAnnonces(data.data)
      } else {
        setError('Erreur lors du chargement des annonces')
      }
    } catch (err) {
      console.error('Error fetching annonces:', err)
      setError('Erreur de connexion')
    } finally {
      setIsLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cette annonce ?')) return

    try {
      const response = await fetch(`/api/annonces?id=${id}`, {
        method: 'DELETE'
      })

      if (response.ok) {
        setAnnonces(annonces.filter(a => a.id !== id))
      } else {
        alert('Erreur lors de la suppression')
      }
    } catch (err) {
      console.error('Error deleting annonce:', err)
      alert('Erreur de connexion')
    }
  }

  const filteredAnnonces = annonces.filter(annonce => {
    const matchesSearch = annonce.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         annonce.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = !statusFilter || annonce.status === statusFilter
    return matchesSearch && matchesStatus
  })

  if (!user || (user.role !== 'SELLER' && user.role !== 'ADMIN')) {
    return (
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Accès non autorisé</h1>
            <p className="text-muted-foreground mb-4">Vous devez être vendeur pour accéder à cette page</p>
            <Link href="/products">
              <Button>Retour aux produits</Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 py-8 w-full">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h1 className="text-4xl font-bold text-foreground">Mes Annonces</h1>
              <p className="text-muted-foreground">Gérez vos annonces et promotions</p>
            </div>
            <Button 
              onClick={() => setShowCreateForm(true)}
              className="bg-accent hover:bg-accent/90 text-accent-foreground"
            >
              <Plus size={20} className="mr-2" />
              Nouvelle annonce
            </Button>
          </div>

          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search size={20} className="absolute left-3 top-3 text-muted-foreground" />
              <Input
                placeholder="Rechercher une annonce..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-2 border border-border rounded-lg bg-card text-foreground"
              >
                <option value="">Tous les statuts</option>
                <option value="active">Actives</option>
                <option value="inactive">Inactives</option>
                <option value="expired">Expirées</option>
              </select>
            </div>
          </div>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent mx-auto mb-4"></div>
              <p className="text-muted-foreground">Chargement des annonces...</p>
            </div>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <h2 className="text-xl font-semibold text-foreground mb-2">Erreur de chargement</h2>
              <p className="text-muted-foreground mb-4">{error}</p>
              <Button onClick={fetchAnnonces} className="bg-accent hover:bg-accent/90">
                Réessayer
              </Button>
            </div>
          </div>
        )}

        {/* Annonces Grid */}
        {!isLoading && !error && (
          <>
            {filteredAnnonces.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredAnnonces.map((annonce) => (
                  <Card key={annonce.id} className="overflow-hidden hover:shadow-lg transition">
                    <CardHeader className="p-0">
                      {annonce.imageUrl && (
                        <div className="relative h-48 bg-muted flex items-center justify-center">
                          <img
                            src={annonce.imageUrl}
                            alt={annonce.title}
                            className={`${
                              annonce.imageUrl?.includes('professional-electrician-tools-equipment') 
                                ? 'max-w-full max-h-full object-contain' 
                                : 'w-full h-full object-cover'
                            }`}
                            onError={(e) => {
                              const target = e.target as HTMLImageElement
                              target.src = "/placeholder.svg"
                            }}
                          />
                          <div className="absolute top-2 right-2">
                            <Badge className={STATUS_COLORS[annonce.status]}>
                              {STATUS_LABELS[annonce.status]}
                            </Badge>
                          </div>
                        </div>
                      )}
                    </CardHeader>
                    <CardContent className="p-4">
                      <CardTitle className="text-lg mb-2 line-clamp-2">{annonce.title}</CardTitle>
                      
                      <div className="space-y-2 mb-4">
                        {annonce.price && (
                          <p className="text-xl font-bold text-accent">
                            {annonce.price.toLocaleString()} FCFA
                          </p>
                        )}
                        
                        {annonce.category && (
                          <Badge variant="secondary">{annonce.category}</Badge>
                        )}
                        
                        {annonce.location && (
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <MapPin size={14} />
                            {annonce.location}
                          </div>
                        )}
                        
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Calendar size={14} />
                          Expire: {new Date(annonce.expiresAt).toLocaleDateString()}
                        </div>
                      </div>

                      <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                        {annonce.description}
                      </p>

                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setEditingAnnonce(annonce)}
                          className="flex-1"
                        >
                          <Edit size={14} className="mr-1" />
                          Modifier
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDelete(annonce.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 size={14} />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                  <ImageIcon size={40} className="text-muted-foreground" />
                </div>
                <h2 className="text-2xl font-bold text-foreground mb-2">Aucune annonce</h2>
                <p className="text-muted-foreground mb-6">
                  Commencez par créer votre première annonce
                </p>
                <Button 
                  onClick={() => setShowCreateForm(true)}
                  className="bg-accent hover:bg-accent/90 text-accent-foreground"
                >
                  <Plus size={20} className="mr-2" />
                  Créer une annonce
                </Button>
              </div>
            )}
          </>
        )}
      </main>

      <Footer />

      {/* Annonce Form Modal */}
      {(showCreateForm || editingAnnonce) && (
        <AnnonceForm
          annonce={editingAnnonce}
          onClose={() => {
            setShowCreateForm(false)
            setEditingAnnonce(null)
          }}
          onSave={() => {
            fetchAnnonces()
            setShowCreateForm(false)
            setEditingAnnonce(null)
          }}
          sellerId={user?.id || ""}
        />
      )}
    </div>
  )
}
