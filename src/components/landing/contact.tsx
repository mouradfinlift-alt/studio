"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function Contact() {
  const mapImage = PlaceHolderImages.find(img => img.id === "contact-map");
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    
    // In a real app, you would handle form submission to a backend here.
    
    toast({
      title: "Message envoyé !",
      description: "Merci de nous avoir contactés. Nous vous répondrons bientôt.",
    });
    form.reset();
  };

  return (
    <section id="contact" className="py-12 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">Parlons de votre projet</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Contactez-nous pour un devis gratuit ou pour toute question. Notre équipe est à votre écoute.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-12 items-start max-w-6xl mx-auto">
          <Card>
            <CardContent className="p-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="first-name">Prénom</Label>
                    <Input id="first-name" placeholder="Jean" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="last-name">Nom</Label>
                    <Input id="last-name" placeholder="Dupont" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="email@exemple.com" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Téléphone</Label>
                  <Input id="phone" type="tel" placeholder="028 00 60 31" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea id="message" placeholder="Décrivez votre projet ou votre question..." required rows={5}/>
                </div>
                <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold">Envoyer le message</Button>
              </form>
            </CardContent>
          </Card>
          <div className="space-y-8">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold">Nos coordonnées</h3>
              <div className="space-y-3 text-lg">
                <Link href="tel:028006031" className="flex items-center gap-3 hover:text-primary transition-colors">
                  <Phone className="w-5 h-5 flex-shrink-0" />
                  <span>028 00 60 31</span>
                </Link>
                <Link href="tel:+213770541341" className="flex items-center gap-3 hover:text-primary transition-colors">
                  <Phone className="w-5 h-5 flex-shrink-0" />
                  <span>+213 770 541 341</span>
                </Link>
                <Link href="tel:+213770074114" className="flex items-center gap-3 hover:text-primary transition-colors">
                  <Phone className="w-5 h-5 flex-shrink-0" />
                  <span>+213 770 074 114</span>
                </Link>
                <Link href="tel:+213770550509" className="flex items-center gap-3 hover:text-primary transition-colors">
                  <Phone className="w-5 h-5 flex-shrink-0" />
                  <span>+213 770 550 509</span>
                </Link>
                <Link href="mailto:info@finlift.dz" className="flex items-center gap-3 hover:text-primary transition-colors">
                  <Mail className="w-5 h-5 flex-shrink-0" />
                  <span>info@finlift.dz</span>
                </Link>
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 mt-1 flex-shrink-0" />
                  <span>Cite Driouche Bâtiment 12 Draria - Alger</span>
                </div>
              </div>
            </div>
            <div className="rounded-lg overflow-hidden border shadow-lg">
              {mapImage && (
                <Image
                  src={mapImage.imageUrl}
                  width={600}
                  height={450}
                  alt={mapImage.description}
                  className="w-full aspect-video object-cover"
                  data-ai-hint={mapImage.imageHint}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
