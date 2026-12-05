import type { ReactNode } from "react";
import { estimateShipping, FREE_SHIPPING_THRESHOLD } from "@/lib/cart";
import { formatPrice } from "@/lib/format";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

interface OrderSummaryProps {
  subtotal: number;
  children?: ReactNode; // the action button (Checkout / Place order)
}

export default function OrderSummary({
  subtotal,
  children,
}: OrderSummaryProps) {
  const shipping = estimateShipping(subtotal);
  const toFree = FREE_SHIPPING_THRESHOLD - subtotal;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Order summary</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Subtotal</span>
          <span>{formatPrice(subtotal)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Shipping (estimated)</span>
          <span>{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
        </div>
        {toFree > 0 && (
          <p className="text-xs text-muted-foreground">
            Add {formatPrice(toFree)} more for free shipping.
          </p>
        )}
        <Separator />
        <div className="flex justify-between font-semibold">
          <span>Estimated total</span>
          <span>{formatPrice(subtotal + shipping)}</span>
        </div>
        <p className="text-xs text-muted-foreground">
          Payment: cash on delivery. The final amount is confirmed when you
          place the order.
        </p>
        {children}
      </CardContent>
    </Card>
  );
}
