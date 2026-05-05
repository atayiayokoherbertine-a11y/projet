"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { Plus, Edit, Trash2, Package } from "lucide-react"

export const dynamic = 'force-dynamic'

interface Product {
  id: string
  name: string
  description: string
  price: number
  category: string
  stockQuantity: number
  imageUrl?: string
  createdAt: string
}

export default function VendeurProduits() {
  const router = useRouter()
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isAuthorized, setIsAuthorized] = useState(false)

  useEffect(() => {
    checkAuth()
  }, [])

  const checkAuth = () => {
    try {
      const userData = localStorage.getItem('user')
      console.log('Vendeur produits - localStorage user:', userData)
      
      if (!userData) {
        console.log('No user data found, redirecting to login')
        setTimeout(() => router.push('/login'), 100)
        return
      }

      const user = JSON.parse(userData)
      console.log('Vendeur produits - User data found:', {
        id: user.id,
        email: user.email,
        role: user.role,
        roleType: typeof user.role
      })
      
      // Check if user has SELLER or ADMIN role
      const isAuthorizedUser = user.role === 'SELLER' || user.role === 'ADMIN'
      console.log('Vendeur produits - Is authorized (SELLER/ADMIN)?', isAuthorizedUser)
      
      if (!isAuthorizedUser) {
        console.log('User role is not SELLER/ADMIN, actual role:', user.role)
        setTimeout(() => router.push('/unauthorized'), 100)
        return
      }

      console.log('User authorized, setting authorized state and fetching products')
      setIsAuthorized(true)
      fetchProducts()
    } catch (error) {
      console.error('Erreur d\'authentification:', error)
      setTimeout(() => router.push('/login'), 100)
    }
  }

  const fetchProducts = async () => {
    try {
      const userData = localStorage.getItem('user')
      if (!userData) {
        setError("Utilisateur non authentifié")
        setLoading(false)
        return
      }

      const user = JSON.parse(userData)
      console.log('Fetching products for seller:', user.id)
      
      const response = await fetch(`/api/products?sellerId=${user.id}`)
      console.log('Fetch products response status:', response.status)
      
      if (response.ok) {
        const data = await response.json()
        console.log('Full API response:', data)
        
        // Handle both direct array and {success, data} response format
        let productsArray = Array.isArray(data) ? data : (data.data || [])
        console.log('Products array before setting state:', productsArray)
        
        // Log details about each product
        productsArray.forEach((product: any) => {
          console.log(`Product: ${product.name}, ImageUrl: ${product.imageUrl}`)
        })
        
        setProducts(productsArray)
        setError(null) // Clear any previous errors
      } else {
        console.error('Error fetching products:', response.status)
        setError("Erreur lors du chargement des produits")
      }
    } catch (err) {
      console.error('Fetch error:', err)
      setError(err instanceof Error ? err.message : "Une erreur est survenue")
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (productId: string) => {
    try {
      const response = await fetch(`/api/products/${productId}`, {
        method: "DELETE"
      })

      if (!response.ok) {
        throw new Error("Erreur lors de la suppression")
      }

      setProducts(products.filter(p => p.id !== productId))
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur lors de la suppression")
    }
  }

  if (!isAuthorized) {
    return (
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1 flex items-center justify-center px-4 py-12">
          <div className="text-center">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-accent mx-auto mb-4"></div>
            <p className="text-muted-foreground">Vérification des droits d'accès...</p>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  if (loading) {
    return (
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1 flex items-center justify-center px-4 py-12">
          <div className="text-center">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-accent mx-auto mb-4"></div>
            <p className="text-muted-foreground">Chargement de vos produits...</p>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-1 max-w-6xl mx-auto px-4 py-8 w-full">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-2">Mes Produits</h1>
            <p className="text-muted-foreground">Gérez vos produits en ligne</p>
          </div>
          <Button asChild className="bg-accent hover:bg-accent/90 text-accent-foreground">
            <Link href="/vendeur/ajouter-produit">
              <Plus className="w-4 h-4 mr-2" />
              Ajouter un produit
            </Link>
          </Button>
        </div>

        {error && (
          <div className="mb-6 bg-red-100 border border-red-300 text-red-800 p-4 rounded-lg">
            {error}
          </div>
        )}

        {products.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Package className="w-12 h-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">Aucun produit</h3>
              <p className="text-muted-foreground text-center mb-4">
                Vous n'avez pas encore ajouté de produits. Commencez par en créer un !
              </p>
              <Button asChild className="bg-accent hover:bg-accent/90 text-accent-foreground">
                <Link href="/vendeur/ajouter-produit">
                  <Plus className="w-4 h-4 mr-2" />
                  Ajouter votre premier produit
                </Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <Card key={product.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  {product.imageUrl && (
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className="w-full h-48 object-cover rounded-lg mb-4"
                    />
                  )}
                  <CardTitle className="text-lg">{product.name}</CardTitle>
                  <div className="flex items-center justify-between">
                    <Badge variant="secondary">{product.category}</Badge>
                    <span className="text-lg font-bold text-accent">
                      {product.price.toLocaleString()} FCFA
                    </span>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                    {product.description || "Aucune description"}
                  </p>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm text-muted-foreground">
                      Stock: {product.stockQuantity}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      {new Date(product.createdAt).toLocaleDateString('fr-FR')}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1">
                      <Edit className="w-4 h-4 mr-1" />
                      Modifier
                    </Button>
                    <Button 
                      variant="destructive" 
                      size="sm"
                      onClick={() => handleDelete(product.id)}
                    >
                      <Trash2 className="w-4 h-4 mr-1" />
                      Supprimer
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}
