"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";

const blogPosts = [
  {
    id: "blog-post-1",
    category: "Technologie",
    title: "Les dernières innovations dans les ascenseurs connectés",
    excerpt: "Découvrez comment l'Internet des Objets (IoT) transforme la maintenance prédictive et l'expérience utilisateur.",
    imageHint: "futuristic elevator"
  },
  {
    id: "blog-post-2",
    category: "Sécurité",
    title: "Normes de sécurité 2024 : ce que vous devez savoir",
    excerpt: "Un aperçu complet des nouvelles réglementations pour garantir la sécurité et la conformité de vos installations.",
    imageHint: "elevator mechanism"
  },
  {
    id: "blog-post-luxury-design",
    category: "Design",
    title: "Tendances de design pour les cabines d'ascenseur de luxe",
    excerpt: "Inspirez-vous des dernières tendances en matière de matériaux, d'éclairage et de design pour des cabines uniques.",
    imageHint: "luxury elevator interior"
  },
];

export function Blog() {
  return (
    <section id="blog" className="py-12 md:py-24 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">Notre Blog</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Suivez nos actualités, conseils et découvrez les coulisses de l'innovation chez FINLIFT.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
          {blogPosts.map((post) => {
            const image = PlaceHolderImages.find((img) => img.id === post.id);
            return (
              <Card key={post.id} className="overflow-hidden flex flex-col group hover:shadow-xl transition-shadow duration-300 bg-background">
                {image && (
                  <div className="relative w-full h-56">
                    <Image
                      src={image.imageUrl}
                      alt={post.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                      data-ai-hint={post.imageHint}
                    />
                  </div>
                )}
                <CardHeader>
                  <Badge variant="secondary" className="w-fit">{post.category}</Badge>
                  <h3 className="text-xl font-bold pt-2">{post.title}</h3>
                </CardHeader>
                <CardContent className="flex-grow flex flex-col">
                  <p className="text-muted-foreground flex-grow">{post.excerpt}</p>
                  <Button asChild className="mt-4 w-fit" variant="link">
                    <Link href="#" prefetch={false}>
                      Lire la suite
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
        <div className="text-center mt-12">
          <Button asChild variant="outline">
            <Link href="#" prefetch={false}>Voir tous les articles</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
