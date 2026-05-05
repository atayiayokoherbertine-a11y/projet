"use client"

import Link from "next/link"
import Image from "next/image"
import { Mail, Phone, MapPin } from "lucide-react"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-primary text-primary-foreground mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Image 
                src="/logo.png" 
                alt="Smart Electro Logo" 
                width={50} 
                height={50}
                className="object-contain"
              />
              <h3 className="text-lg font-bold">Smart Electro</h3>
            </div>
            <p className="text-primary-foreground/80">
              Votre partenaire de confiance pour tous vos besoins en fournitures électriques professionnelles.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Liens rapides</h4>
            <ul className="space-y-2 text-primary-foreground/80">
              <li>
                <Link href="/products" className="hover:text-accent transition">
                  Produits
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-accent transition">
                  À propos
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-accent transition">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-accent transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h4 className="font-semibold mb-4">Politique</h4>
            <ul className="space-y-2 text-primary-foreground/80">
              <li>
                <Link href="/privacy" className="hover:text-accent transition">
                  Confidentialité
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-accent transition">
                  Conditions
                </Link>
              </li>
              <li>
                <Link href="/shipping" className="hover:text-accent transition">
                  Livraison
                </Link>
              </li>
              <li>
                <Link href="/returns" className="hover:text-accent transition">
                  Retours
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-primary-foreground/80">
              <li className="flex items-center gap-2">
                <Phone size={16} />
                <span>+228 92 074068</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} />
                <span>info@smartelectro.tg</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-1" />
                <span>Aného, Togo</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-primary-foreground/70 text-sm">
            <p>&copy; {currentYear} Smart Electro. Tous droits réservés.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              {/* Ouvre directement la conversation Messenger (page username extrait de l'ancien lien) */}
              <a href="https://m.me/smartsolutions.tg" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition">
                Messenger
              </a>
              {/* Ouvre la conversation WhatsApp avec message pré-rempli */}
              <a href="https://wa.me/92074068?text=Bonjour%20Smart%20Electro%20%2C%20j%27ai%20une%20question" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition">
                WhatsApp
              </a>
              {/* Ouvre la page LinkedIn de l'entreprise. Pour un chat direct, remplacez par l'URL messaging si disponible */}
              <a href="https://www.linkedin.com/company/smart-electro-togo" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition">
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
