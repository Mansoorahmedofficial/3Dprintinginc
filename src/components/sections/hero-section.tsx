import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="py-20 sm:py-32">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-primary/60 to-primary">
          Build Your Vision. One Layer at a Time.
        </h1>
        <p className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground">
          ProtoForge 3D is your one-stop shop for high-performance 3D printers,
          custom electronic components, and precision mechanical parts.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href="#">Explore Products</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="#">Custom Orders</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
