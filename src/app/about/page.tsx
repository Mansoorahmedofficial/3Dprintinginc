import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Users, Target, Lightbulb } from "lucide-react";

export default function AboutPage() {
  const aboutImage = PlaceHolderImages.find((p) => p.id === "about-us-team");

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow">
        <section className="py-20 sm:py-32">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-primary/60 to-primary">
              About ProtoForge 3D
            </h1>
            <p className="mt-6 max-w-3xl mx-auto text-lg text-muted-foreground">
              We are a passionate team of engineers, designers, and makers
              dedicated to pushing the boundaries of what's possible with 3D
              printing and custom fabrication.
            </p>
          </div>
        </section>

        <section className="pb-20">
          <div className="container mx-auto px-4">
            {aboutImage && (
              <div className="relative w-full h-64 md:h-96 rounded-lg overflow-hidden shadow-lg">
                <Image
                  src={""}
                  alt={aboutImage.description}
                  fill
                  className="object-cover"
                  data-ai-hint={aboutImage.imageHint}
                />
                <div className="absolute inset-0 bg-black/40" />
              </div>
            )}
          </div>
        </section>

        <section className="py-20 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-3 gap-12 text-center">
              <div className="flex flex-col items-center">
                <div className="p-4 bg-primary/10 rounded-full mb-4">
                  <Target className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-2">Our Mission</h3>
                <p className="text-muted-foreground">
                  To empower creators and innovators by providing accessible,
                  high-quality tools and components for building their visions.
                </p>
              </div>
              <div className="flex flex-col items-center">
                <div className="p-4 bg-primary/10 rounded-full mb-4">
                  <Lightbulb className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-2">Our Vision</h3>
                <p className="text-muted-foreground">
                  A future where rapid prototyping and custom manufacturing are
                  seamlessly integrated into every creative process, from garage
                  workshops to enterprise R&D.
                </p>
              </div>
              <div className="flex flex-col items-center">
                <div className="p-4 bg-primary/10 rounded-full mb-4">
                  <Users className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-2">Our Team</h3>
                <p className="text-muted-foreground">
                  Comprised of experts in mechanical engineering, electronics,
                  and software, we bring a diverse skillset and a shared passion
                  for making things.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
