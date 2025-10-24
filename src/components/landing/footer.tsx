import Image from "next/image";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-card text-card-foreground border-t">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 py-8 md:flex-row md:px-6">
        <div className="flex items-center gap-2">
          <Image src="https://picsum.photos/seed/logo/32/32" alt="FINLIFT Logo" width={32} height={32} className="rounded-full" />
          <span className="text-lg font-bold">FINLIFT</span>
        </div>
        <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} FINLIFT. Tous droits réservés.</p>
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
