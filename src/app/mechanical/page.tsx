'use client';
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ShoppingCart } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { useCart } from "@/context/cart-context";

const products = [
  {
    name: "CNC Router Kit (3018-Pro)",
    price: "$249.00",
    image: PlaceHolderImages.find(p => p.id === 'cnc-router'),
    description: "Desktop CNC for wood, plastic, and soft aluminum."
  },
  {
    name: "Linear Rail MGN12 (500mm)",
    price: "$22.00",
    image: PlaceHolderImages.find(p => p.id === 'linear-rail'),
    description: "High-precision linear guide for smooth motion systems."
  },
  {
    name: "2020 Aluminum Extrusion (1m)",
    price: "$8.50",
    image: PlaceHolderImages.find(p => p.id === 'aluminum-extrusion'),
    description: "Versatile T-slot aluminum for building custom frames."
  },
  {
    name: "GT2 Timing Belt & Pulley Kit",
    price: "$11.00",
    image: PlaceHolderImages.find(p => p.id === 'timing-belt'),
    description: "Essential components for reliable belt-driven systems."
  },
  {
    name: "Ball Bearing Kit (608zz, 20-pack)",
    price: "$9.00",
    image: PlaceHolderImages.find(p => p.id === 'bearing-kit'),
    description: "Standard bearings for wheels, printers, and more."
  },
  {
    name: "T8 Lead Screw (300mm)",
    price: "$15.00",
    image: PlaceHolderImages.find(p => p.id === 'lead-screw'),
    description: "Provides precise linear movement for Z-axis applications."
  },
  {
    name: "3D Printer Filament (PLA, 1kg)",
    price: "$20.00",
    image: PlaceHolderImages.find(p => p.id === 'filament-spool'),
    description: "High-quality PLA filament for reliable 3D prints."
  },
  {
    name: "Anti-Backlash Nut for T8 Screw",
    price: "$7.50",
    image: PlaceHolderImages.find(p => p.id === 'anti-backlash-nut'),
    description: "Reduces Z-wobble and improves print quality."
  },
];

export default function MechanicalPage() {
  const { addToCart } = useCart();
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow">
        <section className="py-20 sm:py-28">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-primary/60 to-primary">
              Mechanical Parts
            </h1>
            <p className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground">
              Build a solid foundation for your creations with our range of structural, motion, and hardware components.
            </p>
          </div>
        </section>

        <section className="pb-20">
          <div className="container mx-auto px-4">
             <Carousel
              opts={{
                align: "start",
                loop: true,
              }}
              className="w-full"
            >
              <CarouselContent>
                {products.map((product) => (
                   <CarouselItem key={product.name} className="md:basis-1/2 lg:basis-1/3">
                     <div className="p-1">
                      <Card className="w-full flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 hover:border-primary/80 transform hover:-translate-y-2">
                        {product.image && (
                          <div className="relative h-56 w-full">
                             <Image
                              src={product.image.imageUrl}
                              alt={product.image.description}
                              fill
                              className="object-cover"
                              data-ai-hint={product.image.imageHint}
                            />
                          </div>
                        )}
                        <CardContent className="flex-grow p-6">
                          <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
                          <p className="text-muted-foreground text-sm">{product.description}</p>
                        </CardContent>
                        <CardFooter className="flex justify-between items-center p-6 pt-0">
                          <p className="font-bold text-xl text-primary">{product.price}</p>
                          <Button variant="outline" onClick={() => addToCart(product)}>
                            <ShoppingCart className="mr-2 h-4 w-4" />
                            Add to Cart
                          </Button>
                        </CardFooter>
                      </Card>
                     </div>
                   </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="hidden sm:flex" />
              <CarouselNext className="hidden sm:flex" />
            </Carousel>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
