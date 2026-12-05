import type { Product } from "@/types";
import ProductCard from "./ProductCard";
import ProductCardSkeleton from "./ProductCardSkeleton";

export const gridClasses =
  "grid grid-cols-2 gap-6 md:grid-cols-3 xl:grid-cols-4";

export default function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div className={gridClasses}>
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}

export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className={gridClasses}>
      {Array.from({ length: count }, (_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
}
