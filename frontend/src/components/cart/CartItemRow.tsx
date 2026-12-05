import { Link } from "react-router-dom";
import { Trash2 } from "lucide-react";
import { useRemoveCartItem, useUpdateCartItem } from "@/hooks/useCart";
import { getLineProblem, maxQuantity } from "@/lib/cart";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { CartItem } from "@/types";
import { Button } from "@/components/ui/button";
import QuantitySelector from "@/components/product/QuantitySelector";

export default function CartItemRow({ item }: { item: CartItem }) {
  const { product, quantity, lineTotal } = item;
  const update = useUpdateCartItem();
  const remove = useRemoveCartItem();
  const problem = getLineProblem(item);
  const busy = update.isPending || remove.isPending;

  return (
    <li
      className={cn("flex gap-4 py-4 transition-opacity", busy && "opacity-60")}
    >
      <Link
        to={`/products/${product.id}`}
        className="h-24 w-24 shrink-0 overflow-hidden rounded-lg bg-muted sm:h-28 sm:w-28"
      >
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover"
        />
      </Link>

      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs uppercase tracking-wide text-muted-foreground">
              {product.brand}
            </p>
            <Link
              to={`/products/${product.id}`}
              className="line-clamp-2 font-medium hover:underline"
            >
              {product.name}
            </Link>
            <p className="text-sm text-muted-foreground">
              {formatPrice(product.price)} each
            </p>
          </div>
          <p className="font-semibold">{formatPrice(lineTotal)}</p>
        </div>

        {problem === "out-of-stock" && (
          <p role="alert" className="text-sm text-destructive">
            This item is out of stock. Remove it to continue.
          </p>
        )}

        {problem === "over-stock" && (
          <p role="alert" className="text-sm text-destructive">
            Only {product.stock} left.{" "}
            <button
              type="button"
              className="font-medium underline underline-offset-4 disabled:opacity-50"
              disabled={busy}
              onClick={() =>
                update.mutate({
                  productId: product.id,
                  quantity: product.stock,
                })
              }
            >
              Update quantity to {product.stock}
            </button>
          </p>
        )}

        <div className="mt-auto flex items-center justify-between">
          {problem ? (
            <span />
          ) : (
            <QuantitySelector
              value={quantity}
              max={maxQuantity(product.stock)}
              disabled={busy}
              onChange={(n) =>
                update.mutate({ productId: product.id, quantity: n })
              }
            />
          )}
          <Button
            variant="ghost"
            size="sm"
            disabled={busy}
            onClick={() => remove.mutate(product.id)}
            className="text-muted-foreground hover:text-destructive"
          >
            <Trash2 /> Remove
          </Button>
        </div>
      </div>
    </li>
  );
}
