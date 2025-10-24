import Image from "next/image";
import Link from "next/link";
import { Button } from "../ui/button";
import { Facebook, Instagram, Linkedin, Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "../ui/sheet";

const WhatsAppIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
    </svg>
  );

export function Header() {
  const navLinks = [
    { href: "#services", label: "Services" },
    { href: "#pourquoi-nous", label: "Pourquoi Nous" },
    { href: "#realisations", label: "Réalisations" },
    { href: "#blog", label: "Blog" },
    { href: "#temoignages", label: "Témoignages" },
    { href: "#faq", label: "FAQ" },
  ];

  const socialLinks = [
    { href: "https://wa.me/213770541341", label: "WhatsApp", icon: <WhatsAppIcon className="h-5 w-5" /> },
    { href: "https://www.facebook.com/finliftdz", label: "Facebook", icon: <Facebook className="h-5 w-5" /> },
    { href: "https://www.linkedin.com/company/finlift-dz/", label: "LinkedIn", icon: <Linkedin className="h-5 w-5" /> },
    { href: "https://www.instagram.com/finlift.dz/", label: "Instagram", icon: <Instagram className="h-5 w-5" /> },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 max-w-screen-2xl items-center justify-between px-4 md:px-6">
        <Link href="#" className="flex items-center gap-2" prefetch={false}>
          <Image src="/finlift-logo.png" alt="FINLIFT Logo" width={40} height={40} className="rounded-full" />
          <span className="text-lg font-bold text-foreground">FINLIFT</span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
          {navLinks.map(link => (
            <Link key={link.href} href={link.href} className="hover:text-primary transition-colors" prefetch={false}>
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-4">
              {socialLinks.map(link => (
                <Link key={link.label} href={link.href} className="text-muted-foreground hover:text-primary" prefetch={false} aria-label={link.label} target="_blank" rel="noopener noreferrer">
                  {link.icon}
                </Link>
              ))}
            </div>
            <Button asChild className="hidden sm:flex">
                <Link href="#contact" prefetch={false}>Contact</Link>
            </Button>
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="md:hidden">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Ouvrir le menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <div className="grid gap-4 py-6">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="text-lg font-medium hover:text-primary transition-colors"
                      prefetch={false}
                    >
                      {link.label}
                    </Link>
                  ))}
                  <div className="flex gap-4 pt-4">
                    {socialLinks.map(link => (
                        <Link key={link.label} href={link.href} className="text-muted-foreground hover:text-primary" prefetch={false} aria-label={link.label} target="_blank" rel="noopener noreferrer">
                        {link.icon}
                        </Link>
                    ))}
                   </div>
                  <Button asChild>
                    <Link href="#contact" prefetch={false}>Contact</Link>
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
        </div>
      </div>
    </header>
  );
}
