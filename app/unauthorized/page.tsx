import { Button } from "@/components/ui/button";
import Link from "next/link";
import { AlertCircle, ArrowLeft } from "lucide-react";

export default function UnauthorizedPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full space-y-8 text-center">
        <div className="flex justify-center">
          <div className="bg-red-100 p-4 rounded-full">
            <AlertCircle className="h-12 w-12 text-red-600" />
          </div>
        </div>
        <h1 className="text-3xl font-extrabold text-gray-900">Accès refusé</h1>
        <p className="mt-2 text-gray-600">
          Vous n'avez pas les autorisations nécessaires pour accéder à cette page.
          Veuillez vous connecter avec un compte vendeur ou administrateur.
        </p>
        <div className="mt-6">
          <Button asChild variant="outline" className="gap-2">
            <Link href="/">
              <ArrowLeft className="h-4 w-4" />
              Retour à l'accueil
            </Link>
          </Button>
          <Button asChild className="ml-3">
            <Link href="/login?callbackUrl=/vendeur">
              Se connecter
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
