import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import HeroSection from "@/components/sections/hero-section";
import ProductCategories from "@/components/sections/product-categories";
import FeaturedProducts from "@/components/sections/featured-products";
import NewsletterSignup from "@/components/sections/newsletter-signup";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow">
        <HeroSection />
        <ProductCategories />
        <FeaturedProducts />
        <NewsletterSignup />
      </main>
      <Footer />
    </div>
  );
}
