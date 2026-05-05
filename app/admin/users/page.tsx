"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import {
  ArrowLeft,
  Trash2,
  Search,
  AlertCircle,
  Mail,
  Phone,
  MapPin,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface User {
  id: string
  name: string
  email: string
  phone: string
  city: string
  registeredDate: string
  orders: number
}

export default function AdminUsersPage() {
  const router = useRouter()
  const [users, setUsers] = useState<User[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const adminData = localStorage.getItem("admin")
    if (!adminData) {
      router.push("/admin/login")
      return
    }

    // Load mock users
    const mockUsers: User[] = [
      {
        id: "USR-001",
        name: "Jean Dupont",
        email: "jean.dupont@example.com",
        phone: "+228 90 12 34 56",
        city: "Anéhocré",
        registeredDate: "2024-12-01",
        orders: 5,
      },
      {
        id: "USR-002",
        name: "Marie Martin",
        email: "marie.martin@example.com",
        phone: "+228 91 23 45 67",
        city: "Lomé",
        registeredDate: "2024-12-05",
        orders: 3,
      },
      {
        id: "USR-003",
        name: "Pierre Bernard",
        email: "pierre.bernard@example.com",
        phone: "+228 92 34 56 78",
        city: "Sokodé",
        registeredDate: "2024-12-10",
        orders: 2,
      },
      {
        id: "USR-004",
        name: "Sophie Laurent",
        email: "sophie.laurent@example.com",
        phone: "+228 93 45 67 89",
        city: "Kara",
        registeredDate: "2024-12-15",
        orders: 1,
      },
      {
        id: "USR-005",
        name: "Luc Thomas",
        email: "luc.thomas@example.com",
        phone: "+228 94 56 78 90",
        city: "Atakpamé",
        registeredDate: "2024-12-18",
        orders: 0,
      },
    ]
    setUsers(mockUsers)
    setIsLoading(false)
  }, [router])

  const handleDeleteUser = (id: string) => {
    if (confirm("Êtes-vous sûr de vouloir supprimer cet utilisateur?")) {
      setUsers(users.filter(u => u.id !== id))
    }
  }

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.city.toLowerCase().includes(searchTerm.toLowerCase())
  )

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent mx-auto mb-4"></div>
          <p className="text-muted-foreground">Chargement...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Header */}
      <header className="bg-card border-b border-border shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <button
                onClick={() => router.back()}
                className="p-2 hover:bg-muted rounded-lg transition"
              >
                <ArrowLeft className="w-5 h-5 text-foreground" />
              </button>
              <div>
                <h1 className="text-2xl font-bold text-foreground">Gestion des Utilisateurs</h1>
                <p className="text-sm text-muted-foreground">{filteredUsers.length} utilisateur(s)</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-3 text-muted-foreground w-5 h-5" />
            <Input
              type="text"
              placeholder="Rechercher par nom, email ou ville..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Users Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredUsers.map((user) => (
            <div key={user.id} className="bg-card rounded-lg shadow border border-border p-6 hover:shadow-lg transition">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-foreground">{user.name}</h3>
                  <p className="text-xs text-muted-foreground">{user.id}</p>
                </div>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => handleDeleteUser(user.id)}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>

              <div className="space-y-3 mb-4">
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-accent mt-1 flex-shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground">Email</p>
                    <p className="text-sm text-foreground break-all">{user.email}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-accent mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-xs text-muted-foreground">Téléphone</p>
                    <p className="text-sm text-foreground">{user.phone}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-accent mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-xs text-muted-foreground">Ville</p>
                    <p className="text-sm text-foreground">{user.city}</p>
                  </div>
                </div>
              </div>

              <div className="border-t border-border pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <p className="text-muted-foreground">Inscrit le:</p>
                  <p className="text-foreground font-medium">
                    {new Date(user.registeredDate).toLocaleDateString("fr-FR")}
                  </p>
                </div>
                <div className="flex justify-between text-sm">
                  <p className="text-muted-foreground">Commandes:</p>
                  <p className="text-foreground font-medium">{user.orders}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredUsers.length === 0 && (
          <div className="text-center py-12">
            <AlertCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
            <p className="text-muted-foreground">Aucun utilisateur trouvé</p>
          </div>
        )}
      </main>
    </div>
  )
}
