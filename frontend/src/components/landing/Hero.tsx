import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useAppSelector } from "@/app/hooks";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-section.png";

export default function Hero() {
  const status = useAppSelector((s) => s.auth.status);

  return (
    <section className="rounded-3xl bg-primary bg-linear-to-br from-black/75  via-gray-900/65 to-gray-500/65 px-6 py-16 text-primary sm:px-12 sm:py-24">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div className="space-y-3 h-full flex flex-col justify-center">
          <p className="text-sm font-medium uppercase tracking-widest opacity-80">
            Welcome to Mini Store
          </p>
          <h1 className="text-4xl font-bold leading-tight sm:text-6xl">
            Everyday things, picked with care.
          </h1>
          <p className="text-lg opacity-90">
            From headphones to home essentials, shop a small, curated range
            across tech, fashion, home and fitness. Free shipping on orders over
            ₹999.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button
              asChild
              size="lg"
              variant="secondary"
              className="md:card-hover-big md:h-14 md:w-36 md:text-sm sm:card-hover sm:h-10 sm:w-24"
            >
              <Link to="/shop">
                Shop now <ArrowRight />
              </Link>
            </Button>
            {status === "guest" && (
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-primary-foreground/40 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground md:card-hover-big md:h-14 md:w-36 md:text-sm sm:card-hover sm:h-10 "
              >
                <Link to="/signup">Create an account</Link>
              </Button>
            )}
          </div>
        </div>

        <img
          src={heroImage}
          alt="A selection of Mini Store products"
          className="w-full mx-auto h-auto object-contain drop-shadow-2xl"
          loading="eager"
          decoding="async"
        />
      </div>
    </section>
  );
}
