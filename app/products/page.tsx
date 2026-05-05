"use client"

import { useState, useEffect, useMemo } from "react"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import ProductCard from "@/components/product-card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Filter, X, AlertCircle } from "lucide-react"

interface Product {
  id: string
  name: string
  description?: string
  price: number
  category: string
  stock_quantity?: number
  image_url?: string
  rating?: number
  created_at?: Date
  updated_at?: Date
  isPersonal?: boolean
  sellerId?: string
  image: string // Required for ProductCard compatibility
}

const CATEGORIES = ["Câbles", "Boîtiers", "Prises", "Protection", "Interrupteurs", "Éclairage", "Outils"]

const ALL_PRODUCTS = [
  {
    id: "1",
    name: "Câble Électrique 2.5mm² Noir",
    price: 25000,
    image: "/electrical-cable-wire.jpg",
    category: "Câbles",
    rating: 4.5,
    description: "Câble H07VU 2.5mm² rigide. Tension: 450/750V. Longueur: 100m. Conducteur: Cuivre pur. Certifié NFC 15-100.",
  },
  {
    id: "2",
    name: "Boîte de Dérivation PVC 100x100",
    price: 8000,
    image: "/junction-box-electrical.jpg",
    category: "Boîtiers",
    rating: 4.2,
    description: "Boîte IP65 étanche. Dimensions: 100x100x50mm. Couvercle transparent. Entrées pré-percées. Matière: PVC renforcé.",
  },
  {
    id: "3",
    name: "Prise Murale Triple Blanc",
    price: 12000,
    image: "/electrical-outlet-socket.jpg",
    category: "Prises",
    rating: 4.8,
    description: "Prise 3 prises 16A 230V. Avec terre de sécurité. Cadre blanc. Installation encastrée ou en saillie. Norme EN 60884.",
  },
  {
    id: "4",
    name: "Disjoncteur Magnéto-Thermique 32A",
    price: 45000,
    image: "/circuit-breaker-electrical.jpg",
    category: "Protection",
    rating: 4.7,
    description: "Courbe C - Sensibilité 5-10In. 230/400V 50Hz. Pouvoir de coupure 4500A. Largeur 2 modules DIN. Marquage: C32.",
  },
  {
    id: "5",
    name: "Interrupteur Bipolaire 10A",
    price: 5000,
    image: "/light-switch-electrical.jpg",
    category: "Interrupteurs",
    rating: 4.3,
    description: "Interrupteur sectionneur 2P. 250V 10A. Cadre blanc brillant. Installation encastrée. Durée de vie: 100000 cycles.",
  },
  {
    id: "6",
    name: "Ampoule LED Blanc Chaud 12W",
    price: 15000,
    image: "/led-light-bulb.jpg",
    category: "Éclairage",
    rating: 4.6,
    description: "LED E27 12W. Blanc chaud 3000K. 1100 lumens. Durée: 30000h. Consommation: 12W. Angle: 260°.",
  },
  {
    id: "7",
    name: "Câble de Terre Vert-Jaune 6mm²",
    price: 35000,
    image: "/electrical-cable-wire.jpg",
    category: "Câbles",
    rating: 4.4,
    description: "Câble H07VU 6mm² vert-jaune. 450/750V. Conducteur cuivre 99.9%. Longueur: 100m. Section: 6mm².",
  },
  {
    id: "8",
    name: "Connecteur Étanche IP67",
    price: 18000,
    image: "/junction-box-electrical.jpg",
    category: "Boîtiers",
    rating: 4.1,
    description: "Connecteur push-in M25. IP67. Indice de protection: étanche total. Entrées: 4. Matière: Polycarbonate.",
  },
  {
    id: "9",
    name: "Disjoncteur Courbe C 16A",
    price: 35000,
    image: "/circuit-breaker-electrical.jpg",
    category: "Protection",
    rating: 4.9,
    description: "Disjoncteur C16 haute performance. Sensibilité: 5-10In. Pouvoir: 6000A. Type: AC. Module DIN 35mm.",
  },
  {
    id: "10",
    name: "Interrupteur Variateur 0-10V",
    price: 28000,
    image: "/light-switch-electrical.jpg",
    category: "Interrupteurs",
    rating: 4.5,
    description: "Variateur à potentiomètre. Plage: 0-10V. Puissance: 500W max. Installation murale. Blanc brillant.",
  },
  {
    id: "11",
    name: "Ampoule LED Froid 20W E27",
    price: 22000,
    image: "/led-light-bulb.jpg",
    category: "Éclairage",
    rating: 4.7,
    description: "LED E27 20W. Blanc froid 6500K. 2000 lumens. IRC: 80+. Durée: 40000h. CRI: Ra80.",
  },
  {
    id: "12",
    name: "Tournevis Électricien Isolé",
    price: 8000,
    image: "/professional-electrician-tools-equipment.jpg",
    category: "Outils",
    rating: 4.3,
    description: "Set 6 tournevis isolés 1000V. Longueur: 100-125mm. Têtes: Plate et Phillips. Poignée ergonomique.",
  },
  {
    id: "13",
    name: "Câble Coaxial RG6 Blindé",
    price: 12500,
    image: "/electrical-cable-wire.jpg",
    category: "Câbles",
    rating: 4.4,
    description: "Câble RG6 avec tresse 96%. Impédance: 75Ω. Atténuation: -21dB à 1GHz. Longueur: 100m. Blanc.",
  },
  {
    id: "14",
    name: "Boîtier Métallique 200x250",
    price: 38000,
    image: "/junction-box-electrical.jpg",
    category: "Boîtiers",
    rating: 4.6,
    description: "Boîtier acier galvanisé. IP54. Dimensions: 200x250x150mm. Traitement époxy. Montage mural.",
  },
  {
    id: "15",
    name: "Prise Double Schuko 16A",
    price: 18000,
    image: "/electrical-outlet-socket.jpg",
    category: "Prises",
    rating: 4.5,
    description: "Double prise Schuko. 250V 16A. Avec obturateurs. Cadre blanc. Installation encastrée. Norme CEE 7/4.",
  },
  {
    id: "16",
    name: "Parafoudre Modulaire 2 Modules",
    price: 55000,
    image: "/circuit-breaker-electrical.jpg",
    category: "Protection",
    rating: 4.8,
    description: "Parafoudre Type 2. 230/400V. Décharge: 20kA. Largeur: 2 modules DIN. Classe T2. Signal LED.",
  },
  {
    id: "17",
    name: "Interrupteur Tactile Verre",
    price: 32000,
    image: "/light-switch-electrical.jpg",
    category: "Interrupteurs",
    rating: 4.7,
    description: "Interrupteur tactile sans fil. 2 canaux. Verre noir brillant. Portée: 30m. Batteries incluses.",
  },
  {
    id: "18",
    name: "Ampoule LED RGB 16 Couleurs",
    price: 48000,
    image: "/led-light-bulb.jpg",
    category: "Éclairage",
    rating: 4.9,
    description: "Ampoule E27 RGB. 16 millions couleurs. Télécommande IR. Alimentation: 220V. 6W équivalent 40W.",
  },
  {
    id: "19",
    name: "Multimètre Numérique 600V",
    price: 28000,
    image: "/professional-electrician-tools-equipment.jpg",
    category: "Outils",
    rating: 4.6,
    description: "Multimètre digital. Tension: 0-600V AC/DC. Résistance: 0-200MΩ. Continuité. Écran LCD 1999 pts.",
  },
  {
    id: "20",
    name: "Câble Armé 4mm² Cuivre",
    price: 42000,
    image: "/electrical-cable-wire.jpg",
    category: "Câbles",
    rating: 4.5,
    description: "Câble AWG4 armé. Conducteur: Cuivre pur 99.9%. Armure acier. Longueur: 50m. Résistance: rupture 1500kg.",
  },
  {
    id: "21",
    name: "Gaine Conduit Rigide DN20",
    price: 15000,
    image: "/junction-box-electrical.jpg",
    category: "Boîtiers",
    rating: 4.3,
    description: "Conduit PVC rigide DN20. Diamètre intérieur: 20mm. Longueur: 2m. Couleur: Gris. Stockable en sections.",
  },
  {
    id: "22",
    name: "Prise USB Type-A et Type-C",
    price: 24000,
    image: "/electrical-outlet-socket.jpg",
    category: "Prises",
    rating: 4.7,
    description: "Prise combinée USB. Ports: Type-A 3A + Type-C PD 18W. Cadre blanc. Courant: 4.8A. Installation encastrée.",
  },
  {
    id: "23",
    name: "Disjoncteur Différentiel 63A 30mA",
    price: 68000,
    image: "/circuit-breaker-electrical.jpg",
    category: "Protection",
    rating: 4.8,
    description: "Disjoncteur différentiel 2P 63A 30mA. Type AC. Courbe C. Pouvoir 6000A. Largeur: 4 modules DIN.",
  },
  {
    id: "24",
    name: "Interrupteur Crépusculaire Automatique",
    price: 38000,
    image: "/light-switch-electrical.jpg",
    category: "Interrupteurs",
    rating: 4.6,
    description: "Détecteur crépusculaire. Seuil: 5-500 Lux. Délai: 30-300s. Charge: 3600W. IP44. Blanc.",
  },
  {
    id: "25",
    name: "Bande LED Blanc Froid 5m",
    price: 32000,
    image: "/led-light-bulb.jpg",
    category: "Éclairage",
    rating: 4.6,
    description: "Bande LED 5050 SMD. Blanc froid 6500K. 300 LED. 12V DC. 60 LED/m. 14.4W/m. IP20.",
  },
  {
    id: "26",
    name: "Pince Coupante Isolée 1000V",
    price: 22000,
    image: "/professional-electrician-tools-equipment.jpg",
    category: "Outils",
    rating: 4.5,
    description: "Pince coupante diagonale. Longueur: 180mm. Isolation: 1000V. Acier vanadium. Poignée bi-matière.",
  },
  {
    id: "27",
    name: "Câble Souple H07VK 1.5mm² Noir",
    price: 18000,
    image: "/electrical-cable-wire.jpg",
    category: "Câbles",
    rating: 4.4,
    description: "Câble H07VK 1.5mm² noir. Flexible 450/750V. Conducteur: 25 brins. Longueur: 100m. Couleur noir.",
  },
  {
    id: "28",
    name: "Raccord Connecteur Push-in",
    price: 14000,
    image: "/junction-box-electrical.jpg",
    category: "Boîtiers",
    rating: 4.2,
    description: "Connecteur push-in universels. Capacité: 2x0.75-2.5mm². Sans outils. Levier de verrouillage. Transparent.",
  },
  {
    id: "29",
    name: "Prise Sécurité Enfants",
    price: 9500,
    image: "/electrical-outlet-socket.jpg",
    category: "Prises",
    rating: 4.4,
    description: "Prise avec obturateurs rotatifs. 16A 250V. Sécurité enfants. Cadre blanc. Norme EN 60884-2.",
  },
  {
    id: "30",
    name: "Fusible Amovible 20A",
    price: 4000,
    image: "/circuit-breaker-electrical.jpg",
    category: "Protection",
    rating: 4.3,
    description: "Fusible cylindrique céramique. Calibre: 20A. Tension: 250V. Longeur: 31.5mm. Amovible facilement.",
  },
  {
    id: "31",
    name: "Interrupteur Triple Poussoir",
    price: 11000,
    image: "/light-switch-electrical.jpg",
    category: "Interrupteurs",
    rating: 4.4,
    description: "Interrupteur 3 poussoirs indépendants. Charge: 3680W. 250V. Blanc brillant. Contacteur auxiliaire.",
  },
  {
    id: "32",
    name: "Ampoule Halogène 50W GU10",
    price: 13500,
    image: "/led-light-bulb.jpg",
    category: "Éclairage",
    rating: 4.2,
    description: "Ampoule halogène GU10 50W. Blanc chaud 2800K. 750 lumens. 230V. Durée: 2000h. Angle: 45°.",
  },
  {
    id: "33",
    name: "Clé à Molette Chromée 200mm",
    price: 25000,
    image: "/professional-electrician-tools-equipment.jpg",
    category: "Outils",
    rating: 4.5,
    description: "Clé à molette chromée. Longueur: 200mm. Capacité: 0-32mm. Acier forgé. Finition polie brillante.",
  },
  {
    id: "34",
    name: "Câble de Commande 2x2.5mm²",
    price: 32000,
    image: "/electrical-cable-wire.jpg",
    category: "Câbles",
    rating: 4.3,
    description: "Câble de commande twin 2x2.5mm². Tension: 300/500V. Écran LSZH. Longueur: 100m. Couleur gris.",
  },
  {
    id: "35",
    name: "Boîte Encastrée Profonde",
    price: 6500,
    image: "/junction-box-electrical.jpg",
    category: "Boîtiers",
    rating: 4.5,
    description: "Boîte encastrée profonde 65mm. PVC blanc. Diamètre: 67mm. Pour appareillage encastré. Rebord.",
  },
  {
    id: "36",
    name: "Prise Industrielle CEE 63A 5P",
    price: 98000,
    image: "/electrical-outlet-socket.jpg",
    category: "Prises",
    rating: 4.8,
    description: "Prise industrielle CEE 32A 5P. 400V 50Hz. Contact: cuivre nickelé. IP67. Résiliente.",
  },
  {
    id: "37",
    name: "Transformateur Séparation 230V/24V 500VA",
    price: 88000,
    image: "/circuit-breaker-electrical.jpg",
    category: "Protection",
    rating: 4.7,
    description: "Transformateur 230V/24V 500VA. Classe B. Très basse tension sécurité. Bobines cuivre. Refroidissement ventilé.",
  },
  {
    id: "38",
    name: "Minuterie Analogique 24h",
    price: 35000,
    image: "/light-switch-electrical.jpg",
    category: "Interrupteurs",
    rating: 4.6,
    description: "Minuterie mécanique 24h. Charge: 3680W. 250V 16A. Incrément: 15min. IP20. Blanc brillant.",
  },
  {
    id: "39",
    name: "Projecteur LED SMD 150W",
    price: 135000,
    image: "/led-light-bulb.jpg",
    category: "Éclairage",
    rating: 4.8,
    description: "Projecteur LED SMD 150W. Blanc froid 6500K. 13500 lumens. IP65. Alimentation: 220V. Durée: 50000h.",
  },
  {
    id: "40",
    name: "Testeur Électrique Sans Contact",
    price: 38000,
    image: "/professional-electrician-tools-equipment.jpg",
    category: "Outils",
    rating: 4.7,
    description: "Détecteur sans contact 12-1000V AC. LED + Bip. Plage: 10-1000V. Isolation: 600V. Batterie incluse.",
  },
]

export default function ProductsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [priceRange, setPriceRange] = useState([0, 50000])
  const [sortBy, setSortBy] = useState("featured")
  const [products, setProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setIsLoading(true)
        setError(null)

        // Récupérer les produits avec les produits personnels inclus
        const response = await fetch('/api/products?includePersonal=true')
        const data = await response.json()

        if (data.success) {
          // Adapter le format pour correspondre à l'interface attendue
          let adaptedProducts = data.data.map((product: any) => ({
            ...product,
            image: product.imageUrl || product.image_url || product.image || "/placeholder.svg",
            stock_quantity: product.stock_quantity || product.stockQuantity,
          }))
          
          // Si aucun produit dans la DB, utiliser les produits statiques
          if (adaptedProducts.length === 0) {
            adaptedProducts = ALL_PRODUCTS.map(product => ({
              ...product,
              image: product.image || "/placeholder.svg",
              stock_quantity: product.stock_quantity || 10,
            }))
          }
          
          console.log('Adapted products:', adaptedProducts)
          setProducts(adaptedProducts)
        } else {
          setError('Erreur lors du chargement des produits')
        }
      } catch (err) {
        console.error('Error fetching products:', err)
        setError('Erreur de connexion')
      } finally {
        setIsLoading(false)
      }
    }

    fetchProducts()
  }, [])

  const filteredProducts = useMemo(() => {
    let filtered = [...products] // Créer une copie du tableau pour éviter de modifier l'état directement
    
    console.log('Filtering products:', filtered.length, 'products available')
    console.log('Search query:', searchQuery)
    console.log('Selected category:', selectedCategory)

    // Filtre par recherche
    if (searchQuery) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase())
      )
      console.log('After search filter:', filtered.length, 'products')
    }

    // Filtre par catégorie
    if (selectedCategory) {
      filtered = filtered.filter(product => product.category === selectedCategory)
      console.log('After category filter:', filtered.length, 'products')
    }

    // Filtre par prix
    filtered = filtered.filter(product =>
      product.price >= priceRange[0] && product.price <= priceRange[1]
    )

    // Tri
    switch (sortBy) {
      case "price-low":
        filtered.sort((a, b) => a.price - b.price)
        break
      case "price-high":
        filtered.sort((a, b) => b.price - a.price)
        break
      case "rating":
        filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0))
        break
      case "newest":
        filtered.sort((a, b) => {
          const dateA = a.created_at ? new Date(a.created_at).getTime() : 0
          const dateB = b.created_at ? new Date(b.created_at).getTime() : 0
          return dateB - dateA
        })
        break
      default:
        // featured - pas de tri spécifique
        break
    }

    console.log('Final filtered products:', filtered.length)
    return filtered
  }, [products, searchQuery, selectedCategory, priceRange, sortBy])

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 py-8 w-full">
        {/* Loading State */}
        {isLoading && (
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent mx-auto mb-4"></div>
              <p className="text-muted-foreground">Chargement des produits...</p>
            </div>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
              <h2 className="text-xl font-semibold text-foreground mb-2">Erreur de chargement</h2>
              <p className="text-muted-foreground mb-6">{error}</p>
              <Button
                onClick={() => window.location.reload()}
                className="bg-accent hover:bg-accent/90"
              >
                Réessayer
              </Button>
            </div>
          </div>
        )}

        {/* Content */}
        {!isLoading && !error && (
          <>
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-4xl font-bold text-foreground mb-2">Catalogue de Produits</h1>
              <p className="text-muted-foreground">
                Découvrez notre large sélection de fournitures électriques et produits personnels ({filteredProducts.length} produit(s))
              </p>
            </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <div className="lg:w-64 flex-shrink-0" id="search-section">
            <div className="sticky top-20 space-y-6">
              {/* Search */}
              <div className="bg-card p-4 rounded-lg border border-border">
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <Search size={18} />
                  Rechercher
                </h3>
                <Input
                  type="text"
                  placeholder="Nom du produit..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full"
                />
              </div>

              {/* Categories Filter */}
              <div className="bg-card p-4 rounded-lg border border-border">
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <Filter size={18} />
                  Catégories
                </h3>
                <div className="space-y-2">
                  <button
                    onClick={() => setSelectedCategory(null)}
                    className={`w-full text-left px-3 py-2 rounded transition ${
                      selectedCategory === null ? "bg-accent text-accent-foreground" : "hover:bg-muted"
                    }`}
                  >
                    Tous les produits
                  </button>
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`w-full text-left px-3 py-2 rounded transition ${
                        selectedCategory === cat ? "bg-accent text-accent-foreground" : "hover:bg-muted"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="bg-card p-4 rounded-lg border border-border">
                <h3 className="font-semibold mb-3">Gamme de prix</h3>
                <div className="space-y-3">
                  <div>
                    <label className="text-sm text-muted-foreground">Min: {priceRange[0].toLocaleString()} FC</label>
                    <input
                      type="range"
                      min="0"
                      max="50000"
                      value={priceRange[0]}
                      onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                      className="w-full"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-muted-foreground">Max: {priceRange[1].toLocaleString()} FC</label>
                    <input
                      type="range"
                      min="0"
                      max="50000"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                      className="w-full"
                    />
                  </div>
                </div>
              </div>

              {/* Clear Filters */}
              {(searchQuery || selectedCategory || priceRange[0] > 0 || priceRange[1] < 50000) && (
                <Button
                  onClick={() => {
                    setSearchQuery("")
                    setSelectedCategory(null)
                    setPriceRange([0, 50000])
                  }}
                  variant="outline"
                  className="w-full"
                >
                  <X size={16} className="mr-2" />
                  Réinitialiser filtres
                </Button>
              )}
            </div>
          </div>

          {/* Products Grid */}
          <div className="flex-1">
            {/* Sort Options */}
            <div className="mb-6 flex justify-between items-center flex-wrap gap-4">
              
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 border border-border rounded-lg bg-card text-foreground"
              >
                <option value="featured">En vedette</option>
                <option value="price-low">Prix: Bas vers Haut</option>
                <option value="price-high">Prix: Haut vers Bas</option>
                <option value="rating">Meilleure note</option>
                <option value="newest">Plus récent</option>
              </select>
            </div>

            {/* Products Grid */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground text-lg">Aucun produit trouvé</p>
                <p className="text-sm text-muted-foreground mt-2">Essayez d'ajuster vos filtres</p>
                
              </div>
            )}
          </div>
        </div>
        </>
        )}
      </main>

      <Footer />
    </div>
  )
}
