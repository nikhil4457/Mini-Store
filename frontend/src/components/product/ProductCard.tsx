import { Link } from "react-router-dom";
import type { Product } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import PriceTag from "./PriceTag";
import RatingStars from "./RatingStars";
import { useTheme } from "next-themes";
import { cn } from "cn";

export default function ProductCard({ product }: { product: Product }) {
  const outOfStock = product.stock === 0;
  const { resolvedTheme } = useTheme();

  return (
    <Link to={`/products/${product.id}`} className="group block">
      <Card
        className={cn(
          "gap-0 overflow-hidden py-0 transition-all duration-200 group-hover:scale-[1.02] group-hover:shadow-md hover:border-muted-foreground hover:border-b-4 hover:border-r-4",
          resolvedTheme == "dark" ? "hover:bg-gray-800" : "hover:bg-amber-50",
        )}
      >
        <div className="relative aspect-square overflow-hidden bg-muted">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-103"
          />
          {outOfStock && (
            <Badge variant="secondary" className="absolute left-2 top-2">
              Out of stock
            </Badge>
          )}
        </div>
        <div className="space-y-1.5 p-4">
          <p className="text-xs uppercase tracking-wide text-muted-foreground">
            {product.brand}
          </p>
          <h3 className="line-clamp-2 font-medium leading-snug">
            {product.name}
            name here
          </h3>
          <RatingStars
            rating={product.rating}
            reviewCount={product.reviewCount}
          />
          <PriceTag
            price={product.price}
            originalPrice={product.originalPrice}
          />
        </div>
      </Card>
    </Link>
  );
}
