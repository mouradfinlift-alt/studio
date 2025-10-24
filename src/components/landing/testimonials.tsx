import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Star } from "lucide-react";

const testimonials = [
  {
    quote: "Grâce à Vertical Excellence, notre immeuble bénéficie d'ascenseurs modernes et fiables. Le service est impeccable !",
    name: "Jean Dupont",
    company: "Syndic de Copropriété 'Le Prestige'",
    imageId: "testimonial-client-1"
  },
  {
    quote: "La modernisation de notre monte-charge a transformé notre logistique. Une équipe professionnelle et efficace.",
    name: "Marie Martin",
    company: "Directrice, Logistique Express",
    imageId: "testimonial-client-2"
  },
];

export function Testimonials() {
  return (
    <section id="temoignages" className="py-12 md:py-24 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">Ce que nos clients disent de nous</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            La satisfaction de nos clients est notre meilleure publicité.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 max-w-4xl mx-auto">
          {testimonials.map((testimonial) => {
            const image = PlaceHolderImages.find(img => img.id === testimonial.imageId);
            return (
              <Card key={testimonial.name} className="p-6 flex flex-col justify-between">
                <div>
                  <div className="flex gap-0.5 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                    ))}
                  </div>
                  <blockquote className="text-lg leading-relaxed text-foreground/80">
                    “{testimonial.quote}”
                  </blockquote>
                </div>
                <div className="mt-6 flex items-center gap-4">
                  {image && (
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={image.imageUrl} alt={image.description} data-ai-hint={image.imageHint} />
                      <AvatarFallback>{testimonial.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                  )}
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.company}</p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
