import type React from "react"
import type { Metadata } from "next"
import { Analytics } from "@vercel/analytics/next"
import { CartProvider } from "@/components/cart-context"
import { AuthProvider } from "@/components/auth-context"
import WhatsAppFloat from "@/components/whatsapp-float"
import "./globals.css"

export const metadata: Metadata = {
  title: "Smart Electro - Fournitures Électriques Professionnelles",
  description:
    "Smart Electro: Fournitures électriques de qualité pour électriciens professionnels au Togo. Livraison rapide, prix compétitifs.",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr">
      <body className={`font-sans antialiased`}>
        <AuthProvider>
          <CartProvider>
            {children}
          </CartProvider>
        </AuthProvider>
        <WhatsAppFloat />
        <Analytics />
      </body>
    </html>
  )
}
