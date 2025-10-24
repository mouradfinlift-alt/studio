"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";

export function Contact() {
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

  const contactDetails = [
    {
      icon: <Phone className="h-8 w-8 text-primary" />,
      title: "Téléphone",
      value: "+213 28 00 60 31",
      href: "tel:+21328006031",
    },
    {
      icon: <Phone className="h-8 w-8 text-primary" />,
      title: "Mobile",
      value: "+213 770 550 509",
      href: "tel:+213770550509",
    },
    {
      icon: <Mail className="h-8 w-8 text-primary" />,
      title: "Email",
      value: "info@finlift.dz",
      href: "mailto:info@finlift.dz",
    },
    {
      icon: <MapPin className="h-8 w-8 text-primary" />,
      title: "Adresse",
      value: "Cite Driouche Bâtiment 12 Draria - Alger",
    },
  ];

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
                  <Input id="phone" type="tel" placeholder="+213 28 00 60 31" />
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
            <div>
              <h3 className="text-2xl font-bold mb-6">Nos coordonnées</h3>
              <div className="grid sm:grid-cols-2 gap-6">
                {contactDetails.map((detail) => (
                  <Card key={detail.title} className="bg-card">
                    <CardContent className="p-6 flex flex-col items-center text-center gap-4">
                      <div className="p-3 bg-primary/10 rounded-full">
                        {detail.icon}
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-semibold text-lg">{detail.title}</h4>
                        {detail.href ? (
                           <Link href={detail.href} className="text-muted-foreground hover:text-primary transition-colors block break-words">
                           {detail.value}
                         </Link>
                        ) : (
                          <p className="text-muted-foreground break-words">{detail.value}</p>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
            <div className="rounded-lg overflow-hidden border shadow-lg">
                <iframe
                    src="https://maps.google.com/maps?q=P263+VM%20Draria&t=&z=15&ie=UTF8&iwloc=&output=embed"
                    width="100%"
                    height="350"
                    style={{ border: 0 }}
                    allowFullScreen={false}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="FINLIFT Location"
                ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
