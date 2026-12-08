import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useProduct } from "@/hooks/useProducts";
import { ApiError, getErrorMessage } from "@/api/apiError";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import EmptyState from "@/components/common/EmptyState";
import ErrorState from "@/components/common/ErrorState";
import PriceTag from "@/components/product/PriceTag";
import RatingStars from "@/components/product/RatingStars";
import AddToCartButton from "@/components/product/AddToCartButton";

function StockLabel({ stock }: { stock: number }) {
  if (stock === 0)
    return <p className="font-medium text-destructive">Out of stock</p>;
  if (stock <= 5)
    return (
      <p className="font-medium text-amber-600 dark:text-amber-500">
        Only {stock} left
      </p>
    );
  return (
    <p className="font-medium text-green-600 dark:text-green-500">In stock</p>
  );
}

function NotFound() {
  return (
    <EmptyState
      title="Product not found"
      description="This product doesn't exist or is no longer available."
      action={
        <Button asChild>
          <Link to="/shop">Back to shop</Link>
        </Button>
      }
    />
  );
}

export default function ProductDetailPage() {
  const { id } = useParams();
  const productId = Number(id);
  const validId = Number.isInteger(productId) && productId > 0;

  // Hooks must run on every render, so the invalid-id check comes after
  const {
    data: product,
    isPending,
    isError,
    error,
    refetch,
  } = useProduct(productId);

  if (!validId) return <NotFound />;

  return (
    <div>
      <Button
        asChild
        variant="outline"
        size="lg"
        className="mb-4 h-10 text-sm border-0 card-hover"
      >
        <Link to="/shop">
          <ArrowLeft /> Back to shop
        </Link>
      </Button>

      {isPending && (
        <div className="grid gap-8 md:grid-cols-2">
          <Skeleton className="aspect-square w-full" />
          <div className="space-y-4">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-9 w-3/4" />
            <Skeleton className="h-5 w-40" />
            <Skeleton className="h-8 w-32" />
            <Skeleton className="h-24 w-full" />
          </div>
        </div>
      )}

      {isError &&
        (error instanceof ApiError && error.status === 404 ? (
          <NotFound />
        ) : (
          <ErrorState
            message={getErrorMessage(error)}
            onRetry={() => refetch()}
          />
        ))}

      {product && (
        <div className="flex flex-col gap-10 md:flex-row  md:items-center md:gap-8">
          <div className=" overflow-hidden rounded-xl bg-muted   w-[75vw] m-auto md:aspect-square md:size-100">
            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="space-y-5  flex-1">
            <div className="space-y-2">
              <p className="text-sm uppercase tracking-wide text-muted-foreground">
                {product.brand}
              </p>
              <h1 className="text-3xl font-bold leading-tight font-tt-chocolates tracking-wider">
                {product.name}
              </h1>
              <RatingStars
                rating={product.rating}
                reviewCount={product.reviewCount}
              />
            </div>

            <PriceTag
              price={product.price}
              originalPrice={product.originalPrice}
              className="[&>span:first-child]:text-3xl"
            />

            <StockLabel stock={product.stock} />

            <p className="text-muted-foreground">{product.description}</p>

            <AddToCartButton product={product} />

            <div className="space-y-3.5 border-t pt-5">
              <p className="text-sm">
                <span className="text-muted-foreground">Category: </span>
                <Link
                  to={`/shop?category=${encodeURIComponent(product.category)}`}
                  className="font-medium underline underline-offset-4"
                >
                  {product.category}
                </Link>
              </p>
              <div className="flex flex-wrap gap-2">
                {product.tags.map((tag) => (
                  <Badge
                    key={tag}
                    variant="outline"
                    className="h-8 text-xs text-center"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
