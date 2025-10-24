"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ExternalLink } from "lucide-react";

export function Distributor() {
  return (
    <section id="distributor" className="py-12 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <div className="space-y-6">
            <div className="space-y-4">
                 <p className="text-sm font-semibold text-primary tracking-wider">PARTENAIRE EXCLUSIF</p>
                <h2 className="text-3xl md:text-4xl font-bold">Distributeur Officiel de METRON</h2>
                <p className="text-muted-foreground text-lg">
                FINLIFT est fier d'être le distributeur exclusif en Algérie de la marque METRON, une société grecque leader dans la fabrication d'ascenseurs et de systèmes d'élévation. Ce partenariat nous permet de vous offrir des solutions de pointe, alliant design innovant, fiabilité et technologies de sécurité avancées.
                </p>
            </div>
            <Button asChild>
                <Link href="https://www.metronsa.eu/fr/" target="_blank" rel="noopener noreferrer">
                    Découvrir Metron
                    <ExternalLink className="ml-2 h-4 w-4" />
                </Link>
            </Button>
          </div>
          <div className="flex justify-center items-center p-8 bg-card rounded-lg shadow-lg">
            {/* Note: Please replace this with the actual Metron logo if available */}
            <Image 
                src="https://picsum.photos/seed/metron-logo/400/200" 
                alt="Metron Logo" 
                width={350} 
                height={150}
                className="object-contain"
                data-ai-hint="company logo"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
