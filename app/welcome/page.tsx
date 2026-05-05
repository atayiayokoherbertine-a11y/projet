import { Suspense } from "react"
import WelcomeContent from "@/components/welcome-content"

export default function WelcomePage() {
  return (
    <Suspense fallback={
      <div className="flex flex-col min-h-screen">
        <main className="flex-1 flex items-center justify-center px-4 py-12">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent mx-auto mb-4"></div>
            <p className="text-muted-foreground">Chargement...</p>
          </div>
        </main>
      </div>
    }>
      <WelcomeContent />
    </Suspense>
  )
}
