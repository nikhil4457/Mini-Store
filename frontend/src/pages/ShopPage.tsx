import { useSearchParams } from "react-router-dom";
import { SlidersHorizontal } from "lucide-react";
import { useProducts } from "@/hooks/useProducts";
import { getErrorMessage } from "@/api/apiError";
import { countActiveFilters, parseFilters } from "@/lib/filters";
import type { ProductFilters } from "@/types";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import EmptyState from "@/components/common/EmptyState";
import ErrorState from "@/components/common/ErrorState";
import ProductGrid, {
  ProductGridSkeleton,
} from "@/components/product/ProductGrid";
import FilterPanel from "@/components/shop/FilterPanel";
import SearchBar from "@/components/shop/SearchBar";
import SortSelect from "@/components/shop/SortSelect";
import { cn } from "@/lib/utils";

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const filters = parseFilters(searchParams);
  const activeCount = countActiveFilters(filters);
  const { data, isPending, isError, error, refetch, isFetching } =
    useProducts(filters);

  // The URL is the single source of truth: changing a filter = changing the URL
  function updateFilters(patch: Partial<ProductFilters>, replace = false) {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        for (const [key, value] of Object.entries(patch)) {
          if (value) next.set(key, value);
          else next.delete(key);
        }
        return next;
      },
      { replace },
    );
  }

  function clearFilters() {
    setSearchParams(filters.sort ? { sort: filters.sort } : {});
  }

  const panel = (
    <FilterPanel
      filters={filters}
      activeCount={activeCount}
      onChange={updateFilters}
      onClear={clearFilters}
    />
  );

  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold">Shop</h1>

      <div className="flex gap-8">
        {/* Desktop sidebar */}
        <aside className="hidden w-64 shrink-0 lg:block">{panel}</aside>

        <div className="flex-1 space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row">
            <SearchBar
              value={filters.search ?? ""}
              onChange={(search) => updateFilters({ search }, true)} // replace: typing shouldn't spam history
            />

            {/* Mobile filters in a slide-over sheet */}

            <div className="flex gap-3 justify-between">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" className="lg:hidden w-1/3">
                    <SlidersHorizontal />
                    Filters{activeCount > 0 && ` (${activeCount})`}
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-80 overflow-y-auto">
                  <SheetHeader>
                    <SheetTitle>Filter products</SheetTitle>
                  </SheetHeader>
                  <div className="px-4 pb-6">{panel}</div>
                </SheetContent>
              </Sheet>

              <SortSelect
                value={filters.sort ?? ""}
                onChange={(sort) => updateFilters({ sort })}
              />
            </div>
          </div>

          {data && (
            <p className="text-sm text-muted-foreground">
              {data.total} {data.total === 1 ? "product" : "products"}
            </p>
          )}

          {isPending && <ProductGridSkeleton />}

          {isError && (
            <ErrorState
              message={getErrorMessage(error)}
              onRetry={() => refetch()}
            />
          )}

          {data && data.products.length === 0 && (
            <EmptyState
              title="No products found"
              description="Try a different search or remove some filters."
              action={
                activeCount > 0 ? (
                  <Button variant="outline" onClick={clearFilters}>
                    Clear all filters
                  </Button>
                ) : undefined
              }
            />
          )}

          {data && data.products.length > 0 && (
            <div
              className={cn("transition-opacity", isFetching && "opacity-60")}
            >
              <ProductGrid products={data.products} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
