import Hero from "@/components/landing/Hero";
import CategoryCards from "@/components/landing/CategoryCards";
import FeaturedProducts from "@/components/landing/FeaturedProducts";
import ValueProps from "@/components/landing/ValueProps";

export default function LandingPage() {
  return (
    <div className="space-y-16">
      <Hero />
      <CategoryCards />
      <FeaturedProducts />
      <ValueProps />
    </div>
  );
}
