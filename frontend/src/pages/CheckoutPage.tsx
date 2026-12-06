import { useState } from "react";
import { Navigate } from "react-router-dom";
import { useCart } from "@/hooks/useCart";
import { getErrorMessage } from "@/api/apiError";
import { getLineProblem } from "@/lib/cart";
import { Skeleton } from "@/components/ui/skeleton";
import ErrorState from "@/components/common/ErrorState";
import CheckoutForm from "@/components/checkout/CheckoutForm";

export default function CheckoutPage() {
  const { data: cart, isPending, isError, error, refetch } = useCart();
  const [placed, setPlaced] = useState(false);

  if (isPending) {
    return (
      <div>
        <h1 className="mb-6 text-3xl font-bold">Checkout</h1>
        <div className="grid gap-8 lg:grid-cols-3">
          <Skeleton className="h-[32rem] w-full lg:col-span-2" />
          <Skeleton className="h-64 w-full" />
        </div>
      </div>
    );
  }

  if (isError)
    return (
      <ErrorState message={getErrorMessage(error)} onRetry={() => refetch()} />
    );

  // Guard: nothing to check out, or a line has a stock problem -> back to the cart
  const blocked =
    cart.items.length === 0 ||
    cart.items.some((i) => getLineProblem(i) !== null);
  if (blocked && !placed) return <Navigate to="/cart" replace />;

  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold">Checkout</h1>
      <CheckoutForm cart={cart} onPlaced={() => setPlaced(true)} />
    </div>
  );
}
