'use client'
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
    name: "Arduino UNO Rev3",
    price: "$27.50",
    image: PlaceHolderImages.find(p => p.id === 'arduino-uno'),
    description: "The classic Arduino board for all your microcontroller projects."
  },
  {
    name: "Raspberry Pi 4 Model B (4GB)",
    price: "$55.00",
    image: PlaceHolderImages.find(p => p.id === 'raspberry-pi'),
    description: "A tiny, dual-display, desktop computer...and much more."
  },
  {
    name: "Stepper Motor NEMA 17",
    price: "$14.00",
    image: PlaceHolderImages.find(p => p.id === 'stepper-motor'),
    description: "High-torque motor for 3D printers and CNC machines."
  },
  {
    name: "Breadboard Power Supply 3.3V/5V",
    price: "$5.00",
    image: PlaceHolderImages.find(p => p.id === 'breadboard-psu'),
    description: "Easily power your breadboard projects with stable voltage."
  },
  {
    name: "Digital Multimeter XL830L",
    price: "$12.50",
    image: PlaceHolderImages.find(p => p.id === 'multimeter'),
    description: "An essential tool for any electronics hobbyist for measurements."
  },
  {
    name: "Soldering Iron Kit (60W)",
    price: "$25.00",
    image: PlaceHolderImages.find(p => p.id === 'soldering-kit'),
    description: "A complete kit with adjustable temperature for all soldering tasks."
  },
];

export default function ElectronicsPage() {
  const { addToCart } = useCart();
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow">
        <section className="py-20 sm:py-28">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-primary/60 to-primary">
              Electronic Components
            </h1>
            <p className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground">
              Power up your projects with our curated selection of microcontrollers, motors, and essential tools for makers.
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
              <CarouselPrevious className="hidden sm:flex"/>
              <CarouselNext className="hidden sm:flex"/>
            </Carousel>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
