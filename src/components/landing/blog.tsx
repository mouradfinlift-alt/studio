"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";

const blogPosts = [
  {
    id: "blog-post-1",
    category: "Technologie",
    title: "Les dernières innovations dans les ascenseurs connectés",
    excerpt: "Découvrez comment l'Internet des Objets (IoT) transforme la maintenance prédictive et l'expérience utilisateur.",
    imageUrl: "https://images.unsplash.com/photo-1554052055-1013f2570185?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHxmdXR1cmlzdGljJTIwZWxldmF0b3J8ZW58MHx8fHwxNzYxMzA3NzgzfDA&ixlib=rb-4.1.0&q=80&w=1080",
    imageDescription: "Man interacting with a futuristic elevator interface.",
    imageHint: "futuristic elevator"
  },
  {
    id: "blog-post-2",
    category: "Sécurité",
    title: "Normes de sécurité 2024 : ce que vous devez savoir",
    excerpt: "Un aperçu complet des nouvelles réglementations pour garantir la sécurité et la conformité de vos installations.",
    imageUrl: "https://images.unsplash.com/photo-1543593450-4faaab9a0f6e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxlbGV2YXRvciUyMG1lY2hhbmlzbXxlbnwwfHx8fDE3NjEzMDc3ODN8MA&ixlib=rb-4.1.0&q=80&w=1080",
    imageDescription: "Close-up on the gears and mechanism of an elevator.",
    imageHint: "elevator mechanism"
  },
  {
    id: "blog-post-luxury-design",
    category: "Design",
    title: "Tendances de design pour les cabines d'ascenseur de luxe",
    excerpt: "Inspirez-vous des dernières tendances en matière de matériaux, d'éclairage et de design pour des cabines uniques.",
    imageUrl: "https://images.unsplash.com/photo-1588194634289-424a49c6f21a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxsdXh1cnklMjBlbGV2YXRvciUyMGludGVyaW9yfGVufDB8fHx8MTc2MzkzMDQ5Nnww&ixlib=rb-4.1.0&q=80&w=1080",
    imageDescription: "Interior of a luxurious elevator with gold accents.",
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
            return (
              <Card key={post.id} className="overflow-hidden flex flex-col group hover:shadow-xl transition-shadow duration-300 bg-background">
                {post.imageUrl && (
                  <div className="relative w-full h-56">
                    <Image
                      src={post.imageUrl}
                      alt={post.imageDescription}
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
