'use client';
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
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
    name: "High-Speed Resin Printer (Model X-5)",
    price: "$899.00",
    image: PlaceHolderImages.find(p => p.id === 'high-speed-resin-printer'),
  },
  {
    name: "Customized PCB Enclosure",
    price: "$12.50",
    image: PlaceHolderImages.find(p => p.id === 'pcb-enclosure'),
  },
  {
    name: "Precision Ball Screw Assembly",
    price: "$45.00",
    image: PlaceHolderImages.find(p => p.id === 'ball-screw-assembly'),
  },
];

export default function FeaturedProducts() {
  const { addToCart } = useCart();
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Featured Products</h2>
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full max-w-sm sm:max-w-xl md:max-w-2xl lg:max-w-4xl xl:max-w-6xl mx-auto"
        >
          <CarouselContent className="-ml-4">
            {products.map((product) => (
              <CarouselItem key={product.name} className="pl-4 md:basis-1/2 lg:basis-1/3">
                 <div className="p-1">
                  <Card className="w-full flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 hover:border-primary/80">
                    {product.image && (
                      <CardHeader className="p-0">
                        <Image
                          src={''}
                          alt={product.image.description}
                          width={400}
                          height={300}
                          className="object-cover w-full h-48"
                          data-ai-hint={product.image.imageHint}
                        />
                      </CardHeader>
                    )}
                    <CardContent className="flex-grow p-4">
                      <h3 className="font-semibold">{product.name}</h3>
                    </CardContent>
                    <CardFooter className="flex justify-between items-center p-4 pt-0">
                      <p className="font-bold text-primary">{product.price}</p>
                      <Button variant="outline" size="sm" onClick={() => addToCart(product)}>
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
  );
}
