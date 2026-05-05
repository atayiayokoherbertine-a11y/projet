"use client"

import React from "react"
import { AlertCircle, CheckCircle, Loader } from "lucide-react"
import { Button } from "@/components/ui/button"

interface PaymentStatusProps {
  status: "idle" | "processing" | "success" | "error"
  message?: string
  amount?: number
  transactionId?: string
  onRetry?: () => void
  onClose?: () => void
}

export function PaymentStatus({ status, message, amount, transactionId, onRetry, onClose }: PaymentStatusProps) {
  if (status === "idle") return null

  const baseClasses = "fixed inset-0 z-50 flex items-center justify-center bg-black/50"
  const contentClasses = "bg-white rounded-lg shadow-lg p-8 max-w-md w-full mx-4"

  return (
    <div className={baseClasses}>
      <div className={contentClasses}>
        {/* Processing State */}
        {status === "processing" && (
          <div className="text-center space-y-4">
            <div className="flex justify-center">
              <Loader className="w-12 h-12 text-accent animate-spin" />
            </div>
            <h2 className="text-xl font-bold text-foreground">Traitement du paiement</h2>
            <p className="text-muted-foreground">Veuillez patienter, votre paiement est en cours...</p>
          </div>
        )}

        {/* Success State */}
        {status === "success" && (
          <div className="text-center space-y-4">
            <div className="flex justify-center">
              <CheckCircle className="w-12 h-12 text-green-500" />
            </div>
            <h2 className="text-xl font-bold text-green-600">Paiement réussi!</h2>
            {message && <p className="text-muted-foreground">{message}</p>}
            {amount && <p className="text-lg font-semibold text-foreground">{amount.toLocaleString()} XOF</p>}
            {transactionId && (
              <div className="p-3 bg-muted rounded-lg text-sm">
                <p className="text-muted-foreground">ID Transaction</p>
                <p className="font-mono text-foreground break-all">{transactionId}</p>
              </div>
            )}
            {onClose && (
              <Button onClick={onClose} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground mt-4">
                Continuer
              </Button>
            )}
          </div>
        )}

        {/* Error State */}
        {status === "error" && (
          <div className="text-center space-y-4">
            <div className="flex justify-center">
              <AlertCircle className="w-12 h-12 text-red-500" />
            </div>
            <h2 className="text-xl font-bold text-red-600">Erreur de paiement</h2>
            {message && <p className="text-muted-foreground">{message}</p>}
            <div className="flex gap-3 mt-6">
              {onRetry && (
                <Button onClick={onRetry} className="flex-1 bg-accent hover:bg-accent/90 text-accent-foreground">
                  Réessayer
                </Button>
              )}
              {onClose && (
                <Button onClick={onClose} variant="outline" className="flex-1">
                  Fermer
                </Button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
