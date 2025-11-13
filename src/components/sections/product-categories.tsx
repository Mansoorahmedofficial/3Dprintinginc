import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Printer, Cpu, Wrench } from "lucide-react";
import Link from "next/link";

const categories = [
  {
    name: "3D Printers",
    description: "High-precision FDM and resin printers for hobbyists and professionals.",
    icon: <Printer className="h-12 w-12 text-primary" />,
    href: "#",
  },
  {
    name: "Electronic Components",
    description: "Custom PCBs, microcontrollers, and a wide range of electronic parts.",
    icon: <Cpu className="h-12 w-12 text-primary" />,
    href: "#",
  },
  {
    name: "Mechanical Parts",
    description: "Precision-engineered screws, bearings, and custom mechanical assemblies.",
    icon: <Wrench className="h-12 w-12 text-primary" />,
    href: "#",
  },
];

export default function ProductCategories() {
  return (
    <section className="py-16 bg-secondary">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Product Categories</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((category) => (
            <Link href={category.href} key={category.name} className="group">
              <Card className="h-full text-center bg-card hover:border-primary/80 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 transform hover:-translate-y-1">
                <CardHeader className="items-center">
                  {category.icon}
                  <CardTitle className="mt-4">{category.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{category.description}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
