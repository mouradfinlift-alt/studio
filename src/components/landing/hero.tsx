import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import Link from "next/link";

export function Hero() {
  const heroImage = PlaceHolderImages.find(img => img.id === "portfolio-residential");

  return (
    <section className="relative w-full h-[80vh] min-h-[600px] flex items-center justify-center text-white overflow-hidden">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          data-ai-hint={heroImage.imageHint}
          priority
        />
      )}
      <div className="absolute inset-0 bg-black/40" />
      <div className="relative z-10 container mx-auto px-4 md:px-6 text-center space-y-8">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight drop-shadow-md">
          Qualité supérieure et innovation dans chaque ascension
        </h1>
        <p className="max-w-3xl mx-auto text-lg md:text-xl text-primary-foreground/90 drop-shadow-sm">
          Chez FINLIFT, nous construisons le futur de la mobilité verticale. Votre partenaire de confiance pour des ascenseurs sûrs, efficaces et innovants.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold shadow-lg">
            <Link href="#contact" prefetch={false}>Demander un devis gratuit</Link>
          </Button>
          <Button asChild size="lg" variant="secondary" className="shadow-lg">
            <Link href="#services" prefetch={false}>Découvrir nos services</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
