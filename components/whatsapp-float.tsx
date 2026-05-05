"use client"

import { useState } from "react"
import { MessageCircle, X } from "lucide-react"

export default function WhatsAppFloat() {
  const [isOpen, setIsOpen] = useState(false)
  const phoneNumber = "92074068" // Numéro WhatsApp existant
  const message = "Bonjour Smart Electro, j'ai une question."

  const handleWhatsAppClick = () => {
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">
      {/* Message tooltip */}
      {isOpen && (
        <div className="bg-white rounded-lg shadow-xl p-4 mb-2 max-w-xs animate-fade-in border border-gray-200">
          <div className="flex justify-between items-start mb-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                <MessageCircle size={16} className="text-white" />
              </div>
              <div>
                <p className="font-semibold text-gray-800 text-sm">Smart Electro</p>
                <p className="text-xs text-green-600">En ligne</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-gray-400 hover:text-gray-600 ml-2 transition-colors"
            >
              <X size={16} />
            </button>
          </div>
          <p className="text-sm text-gray-600 mb-3">
            Bonjour ! Comment pouvons-nous vous aider aujourd'hui ?
          </p>
          <button
            onClick={handleWhatsAppClick}
            className="w-full bg-green-500 hover:bg-green-600 text-white rounded-lg px-4 py-2 text-sm font-medium transition-colors flex items-center justify-center gap-2"
          >
            <MessageCircle size={16} />
            Contacter via WhatsApp
          </button>
        </div>
      )}

      {/* WhatsApp Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-xl transition-all duration-300 hover:scale-110 group relative"
        title="Contacter via WhatsApp"
      >
        <MessageCircle size={28} className="group-hover:animate-pulse" />
        
        {/* Badge notification */}
        <div className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold animate-bounce">
          1
        </div>
        
        {/* Pulse animation */}
        <div className="absolute inset-0 bg-green-400 rounded-full animate-ping opacity-20"></div>
      </button>
    </div>
  )
}
