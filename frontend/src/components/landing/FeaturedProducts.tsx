import { Link } from "react-router-dom";
import { useProducts } from "@/hooks/useProducts";
import { getErrorMessage } from "@/api/apiError";
import { Button } from "@/components/ui/button";
import ErrorState from "@/components/common/ErrorState";
import ProductGrid, {
  ProductGridSkeleton,
} from "@/components/product/ProductGrid";

export default function FeaturedProducts() {
  // No filters: the backend guide says to fetch everything and keep featured === true
  const { data, isPending, isError, error, refetch } = useProducts({});
  const featured = data?.products.filter((p) => p.featured) ?? [];

  return (
    <section className="space-y-6 ">
      <div className="flex items-end justify-between gap-4">
        <h2 className="text-2xl font-bold font-dafora tracking-widest">
          Featured products
        </h2>
        <Button asChild variant="link" className="p-0">
          <Link to="/shop">View all</Link>
        </Button>
      </div>

      {isPending && <ProductGridSkeleton count={6} />}
      {isError && (
        <ErrorState
          message={getErrorMessage(error)}
          onRetry={() => refetch()}
        />
      )}
      {data && featured.length > 0 && <ProductGrid products={featured} />}
    </section>
  );
}
