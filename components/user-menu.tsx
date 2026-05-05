"use client"

import Link from "next/link"
import { useState } from "react"
import { User, LogOut, Package, Settings, ChevronDown, Megaphone } from "lucide-react"
import { useAuth } from "@/components/auth-context"

export default function UserMenu() {
  const [isOpen, setIsOpen] = useState(false)
  const { user, logout } = useAuth()

  // Debug logs
  console.log('UserMenu - user:', user)
  console.log('UserMenu - role:', user?.role)
  console.log('UserMenu - email:', user?.email)
  console.log('UserMenu - can see annonces:', user?.role === 'SELLER' || user?.email?.includes('test'))

  const handleLogout = () => {
    logout()
    setIsOpen(false)
  }
 
  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 hover:bg-primary-foreground/10 rounded-lg transition flex items-center gap-2"
      >
        <User size={20} />
        <ChevronDown size={16} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-56 bg-card border border-border rounded-lg shadow-lg z-50">
          <div className="p-4 border-b border-border">
            <p className="font-semibold text-foreground">{user?.name}</p>
            <p className="text-sm text-muted-foreground">{user?.email}</p>
            <span className="inline-block mt-1 px-2 py-1 bg-accent text-accent-foreground text-xs rounded-full">
              {user?.role === 'SELLER' ? 'Vendeur' : user?.role === 'ADMIN' ? 'Admin' : 'Client'}
            </span>
          </div>
          
          <div className="py-2">
            <Link
              href="/profile"
              className="flex items-center gap-3 px-4 py-2 hover:bg-muted transition"
              onClick={() => setIsOpen(false)}
            >
              <User size={16} />
              <span>Mon profil</span>
            </Link>
            
            <Link
              href="/orders"
              className="flex items-center gap-3 px-4 py-2 hover:bg-muted transition"
            >
              <Package size={16} />
              <span>Mes commandes</span>
            </Link>
            
            {/* Lien temporaire pour test - toujours visible */}
            <Link
              href="/vendeur/annonces"
              className="flex items-center gap-3 px-4 py-2 hover:bg-muted transition bg-green-50"
            >
              <Megaphone size={16} />
              <span>Mes annonces (TEST)</span>
            </Link>
            
            {(user?.role === 'SELLER' || user?.email?.includes('test')) && (
              <Link
                href="/vendeur/annonces"
                className="flex items-center gap-3 px-4 py-2 hover:bg-muted transition"
              >
                <Megaphone size={16} />
                <span>Mes annonces</span>
              </Link>
            )}

         <div className="border-t border-border py-2">
            <button
              onClick={handleLogout}
              className="flex items-center gap-3 px-4 py-2 hover:bg-muted transition w-full text-left text-red-600 hover:text-red-700"
            >
              <LogOut size={16} />
              <span>Se déconnecter</span>
            </button>
         </div>
       </div>
       </div>
      )}
    </div>
  )
}
