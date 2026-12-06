import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useAppSelector } from "@/app/hooks";
import { Button } from "@/components/ui/button";

export default function Hero() {
  const status = useAppSelector((s) => s.auth.status);

  return (
    <section className="border border-black rounded-3xl bg-primary bg-linear-to-br from-black/20 to-white/15 px-6 py-16 text-primary-foreground sm:px-12 sm:py-24">
      <div className="max-w-2xl space-y-6">
        <p className="text-sm font-medium uppercase tracking-widest opacity-80">
          Welcome to Mini Store
        </p>
        <h1 className="text-4xl font-bold leading-tight sm:text-6xl">
          Everyday things, picked with care.
        </h1>
        <p className="text-lg opacity-90">
          From headphones to home essentials, shop a small, curated range across
          tech, fashion, home and fitness. Free shipping on orders over ₹999.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button asChild size="lg" variant="secondary">
            <Link to="/shop">
              Shop now <ArrowRight />
            </Link>
          </Button>
          {status === "guest" && (
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-primary-foreground/40 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
            >
              <Link to="/signup">Create an account</Link>
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
