import Image from "next/image";
import Link from "next/link";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="#" className="flex items-center gap-2" prefetch={false}>
          <Image src="https://picsum.photos/seed/logo/40/40" alt="FINLIFT Logo" width={40} height={40} className="rounded-full" />
          <span className="text-lg font-bold text-foreground">FINLIFT</span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
          <Link href="#services" className="hover:text-primary transition-colors" prefetch={false}>
            Services
          </Link>
          <Link href="#pourquoi-nous" className="hover:text-primary transition-colors" prefetch={false}>
            Pourquoi Nous
          </Link>
          <Link href="#realisations" className="hover:text-primary transition-colors" prefetch={false}>
            Réalisations
          </Link>
          <Link href="#temoignages" className="hover:text-primary transition-colors" prefetch={false}>
            Témoignages
          </Link>
          <Link href="#contact" className="hover:text-primary transition-colors" prefetch={false}>
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}
