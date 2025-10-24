import { Mountain } from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-card text-card-foreground border-t">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 py-8 md:flex-row md:px-6">
        <div className="flex items-center gap-2">
          <Mountain className="h-6 w-6 text-primary" />
          <span className="text-lg font-bold">Vertical Excellence</span>
        </div>
        <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} Vertical Excellence. Tous droits réservés.</p>
        <nav className="flex gap-4 sm:gap-6">
          <Link href="#" className="text-sm hover:underline" prefetch={false}>
            Conditions d'utilisation
          </Link>
          <Link href="#" className="text-sm hover:underline" prefetch={false}>
            Politique de confidentialité
          </Link>
        </nav>
      </div>
    </footer>
  );
}
