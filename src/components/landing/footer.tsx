import Image from "next/image";
import Link from "next/link";
import { Facebook, Instagram, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-background text-card-foreground border-t">
      <div className="container mx-auto flex flex-col items-center justify-between gap-6 px-4 py-8 md:flex-row md:px-6">
        <div className="flex items-center gap-2">
          <Image src="/finlift-logo.png" alt="FINLIFT Logo" width={32} height={32} className="rounded-full" />
          <span className="text-lg font-bold">FINLIFT</span>
        </div>
        <p className="text-sm text-muted-foreground order-last md:order-none">&copy; {new Date().getFullYear()} FINLIFT. Tous droits réservés.</p>
        <div className="flex items-center gap-6">
          <nav className="flex gap-4 sm:gap-6">
            <Link href="#" className="text-sm hover:underline" prefetch={false}>
              Conditions
            </Link>
            <Link href="#" className="text-sm hover:underline" prefetch={false}>
              Confidentialité
            </Link>
          </nav>
          <div className="flex gap-4">
            <Link href="#" className="text-muted-foreground hover:text-primary" prefetch={false} aria-label="Facebook">
              <Facebook className="h-5 w-5" />
            </Link>
            <Link href="#" className="text-muted-foreground hover:text-primary" prefetch={false} aria-label="LinkedIn">
              <Linkedin className="h-5 w-5" />
            </Link>
            <Link href="#" className="text-muted-foreground hover:text-primary" prefetch={false} aria-label="Instagram">
              <Instagram className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
