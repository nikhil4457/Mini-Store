import { Link } from "react-router-dom";
import { useCart } from "@/hooks/useCart";
import { getErrorMessage } from "@/api/apiError";
import { getLineProblem } from "@/lib/cart";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import EmptyState from "@/components/common/EmptyState";
import ErrorState from "@/components/common/ErrorState";
import CartItemRow from "@/components/cart/CartItemRow";
import OrderSummary from "@/components/cart/OrderSummary";

export default function CartPage() {
  const { data: cart, isPending, isError, error, refetch } = useCart();

  if (isPending) {
    return (
      <div>
        <h1 className="mb-6 text-3xl font-bold">Your cart</h1>
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            <Skeleton className="h-28 w-full" />
            <Skeleton className="h-28 w-full" />
          </div>
          <Skeleton className="h-64 w-full" />
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <ErrorState message={getErrorMessage(error)} onRetry={() => refetch()} />
    );
  }

  if (cart.items.length === 0) {
    return (
      <EmptyState
        title="Your cart is empty"
        description="Looks like you haven't added anything yet."
        action={
          <Button asChild>
            <Link to="/shop">Start shopping</Link>
          </Button>
        }
      />
    );
  }

  const hasProblems = cart.items.some((item) => getLineProblem(item) !== null);

  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold">
        Your cart{" "}
        <span className="text-lg font-normal text-muted-foreground">
          ({cart.totalItems} items)
        </span>
      </h1>

      <div className="grid items-start gap-8 lg:grid-cols-3">
        <ul className="divide-y rounded-xl border px-4 lg:col-span-2">
          {cart.items.map((item) => (
            <CartItemRow key={item.product.id} item={item} />
          ))}
        </ul>

        <div className="order-first lg:order-none lg:sticky lg:top-24 ">
          <OrderSummary subtotal={cart.subtotal}>
            {hasProblems && (
              <p role="alert" className="text-sm text-destructive">
                Fix the items marked before checking out.
              </p>
            )}
            {hasProblems ? (
              <Button className="mx-auto mt-6 flex max-w-sm h-8" disabled>
                Proceed to checkout
              </Button>
            ) : (
              <Button
                asChild
                className="mx-auto mt-6 flex max-w-sm h-8 card-hover"
              >
                <Link to="/checkout">Proceed to checkout</Link>
              </Button>
            )}
          </OrderSummary>
        </div>
      </div>
    </div>
  );
}
