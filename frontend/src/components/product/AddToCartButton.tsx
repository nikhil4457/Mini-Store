import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Loader2, ShoppingCart } from "lucide-react";
import { useAppSelector } from "@/app/hooks";
import { useAddToCart, useCart } from "@/hooks/useCart";
import { maxQuantity } from "@/lib/cart";
import type { Product } from "@/types";
import { Button } from "@/components/ui/button";
import QuantitySelector from "./QuantitySelector";

export default function AddToCartButton({ product }: { product: Product }) {
  const status = useAppSelector((s) => s.auth.status);
  const navigate = useNavigate();
  const location = useLocation();
  const { data: cart } = useCart();
  const add = useAddToCart();
  const [quantity, setQuantity] = useState(1);

  if (product.stock === 0) {
    return <Button disabled>Out of stock</Button>;
  }

  // The server adds to what's already in the cart, so only offer what's left
  const inCart =
    cart?.items.find((i) => i.product.id === product.id)?.quantity ?? 0;
  const remaining = maxQuantity(product.stock) - inCart;
  // Only reached when remaining > 0, so no lower clamp is needed
  const selected = Math.min(quantity, remaining);

  function handleAdd() {
    if (status !== "authenticated") {
      // Remember this page so login can send the user back
      navigate("/login", { state: { from: location } });
      return;
    }
    add.mutate(
      { productId: product.id, quantity: selected },
      { onSuccess: () => setQuantity(1) },
    );
  }

  return (
    <div className="space-y-3">
      {remaining > 0 ? (
        <div className="flex flex-wrap items-center gap-4">
          <QuantitySelector
            value={selected}
            max={remaining}
            onChange={setQuantity}
          />
          <Button
            onClick={handleAdd}
            disabled={add.isPending}
            size="lg"
            className="card-hover"
          >
            {add.isPending ? (
              <Loader2 className="animate-spin" />
            ) : (
              <ShoppingCart />
            )}
            {add.isPending ? "Adding..." : "Add to cart"}
          </Button>
        </div>
      ) : (
        <Button disabled>Maximum quantity in cart</Button>
      )}

      {inCart > 0 && (
        <p className="text-sm text-muted-foreground">
          {inCart} in your cart.{" "}
          <Link
            to="/cart"
            className="font-medium text-foreground underline underline-offset-4"
          >
            View cart
          </Link>
        </p>
      )}
    </div>
  );
}
