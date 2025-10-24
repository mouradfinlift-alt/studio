import { Button } from "@/components/ui/button";
import Link from "next/link";

export function Hero() {
  const videoId = "kB4Qu3vGIng";
  const videoUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}&controls=0&showinfo=0&modestbranding=1&iv_load_policy=3&disablekb=1&enablejsapi=1`;

  return (
    <section className="relative w-full h-[80vh] min-h-[600px] flex items-center justify-center text-white overflow-hidden">
      <div className="absolute top-1/2 left-1/2 w-full h-full -translate-x-1/2 -translate-y-1/2">
        <iframe
          className="absolute top-0 left-0 w-full h-full pointer-events-none"
          src={videoUrl}
          title="YouTube video player"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>
      <div className="absolute inset-0 bg-black/70" />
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
