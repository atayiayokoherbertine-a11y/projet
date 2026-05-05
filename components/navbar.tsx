"use client"

import Link from "next/link"
import Image from "next/image"
import { User, Search, ShoppingCart } from "lucide-react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { useCart } from "@/components/cart-context"
import { useAuth } from "@/components/auth-context"
import UserMenu from "@/components/user-menu"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const router = useRouter()
  const { itemCount } = useCart()
  const { user } = useAuth()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      router.push(`/products?search=${encodeURIComponent(searchQuery)}#search-section`)
      setSearchQuery("")
    }
  }

  const handleSearchIconClick = () => {
    router.push("/products#search-section")
  }

  return (
    <nav className="bg-primary text-primary-foreground sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-bold text-xl">
            <Image 
              src="/logo.png" 
              alt="Smart Electro Logo" 
              width={50} 
              height={50}
              className="object-contain"
            />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8 flex-1 ml-12">
            <Link href="/products" className="hover:text-accent transition">
              Produits
            </Link>
            <Link href="/about" className="hover:text-accent transition">
              À propos
            </Link>
            <Link href="/contact" className="hover:text-accent transition">
              Contact
            </Link>
             <Link href="/service" className="hover:text-accent transition">
              service
            </Link>

            {/* Search Bar */}
            <form onSubmit={handleSearch} className="flex items-center bg-primary-foreground/10 rounded-lg px-3 py-1.5 flex-1 max-w-xs ml-auto">
              <input
                type="text"
                placeholder="Rechercher un produit..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent text-primary-foreground placeholder-primary-foreground/60 outline-none flex-1 text-sm"
              />
              <button type="submit" className="p-1 hover:text-accent transition">
                <Search size={18} />
              </button>
            </form>
          </div>

          {/* Right Icons */}
          <div className="flex items-center gap-2 md:gap-4">
            {/* Mobile Search */}
            <form onSubmit={handleSearch} className="md:hidden flex items-center bg-primary-foreground/10 rounded-lg px-2 py-1">
              <input
                type="text"
                placeholder="Rechercher..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent text-primary-foreground placeholder-primary-foreground/60 outline-none text-sm w-32"
              />
              <button type="submit" className="p-1 hover:text-accent transition">
                <Search size={18} />
              </button>
            </form>

            <button 
              onClick={handleSearchIconClick}
              className="md:hidden p-2 hover:bg-primary-foreground/10 rounded-lg transition"
              title="Aller à la recherche"
            >
              <Search size={20} />
            </button>

            <Link href="/cart" className="relative p-2 hover:text-accent transition">
              <ShoppingCart size={24} />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-accent text-accent-foreground text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </Link>
            
            {user ? (
              <div className="flex items-center gap-3">
                <p className="hidden sm:block text-sm font-medium text-primary-foreground">{user.name}</p>
                <UserMenu />
              </div>
            ) : (
              <Link href="/login">
                <button className="p-2 hover:bg-primary-foreground/10 rounded-lg transition">
                  <User size={20} />
                </button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
