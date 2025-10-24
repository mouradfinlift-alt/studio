import Image from "next/image";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Link from "next/link";

const projects = [
  {
    id: "portfolio-residential",
    title: "Ascenseur Résidentiel Moderne",
    description: "Installation d'un ascenseur privatif sur mesure dans une villa de luxe.",
  },
  {
    id: "portfolio-commercial",
    title: "Mobilité Commerciale",
    description: "Batterie d'ascenseurs à haute capacité pour un centre commercial achalandé.",
  },
  {
    id: "portfolio-panoramic",
    title: "Vue Panoramique",
    description: "Création d'un ascenseur panoramique extérieur pour une tour de bureaux.",
  },
];

export function Portfolio() {
  return (
    <section id="realisations" className="py-12 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">Des projets qui parlent d'eux-mêmes</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Notre portfolio témoigne de notre engagement envers la qualité et l'innovation.
          </p>
        </div>
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full max-w-5xl mx-auto"
        >
          <CarouselContent>
            {projects.map((project) => {
              const image = PlaceHolderImages.find(img => img.id === project.id);
              return (
                <CarouselItem key={project.id} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1 h-full">
                    <Card className="overflow-hidden h-full flex flex-col group hover:shadow-xl transition-shadow duration-300">
                      {image && (
                        <div className="relative w-full h-48 overflow-hidden">
                          <Image
                            src={image.imageUrl}
                            alt={image.description}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                            data-ai-hint={image.imageHint}
                          />
                        </div>
                      )}
                      <CardHeader className="flex-grow">
                        <CardTitle>{project.title}</CardTitle>
                        <CardDescription className="pt-2">{project.description}</CardDescription>
                      </CardHeader>
                    </Card>
                  </div>
                </CarouselItem>
              );
            })}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:flex"/>
          <CarouselNext className="hidden sm:flex"/>
        </Carousel>
        <div className="text-center mt-12">
          <Button asChild variant="outline">
            <Link href="#" prefetch={false}>Voir toutes nos réalisations</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
