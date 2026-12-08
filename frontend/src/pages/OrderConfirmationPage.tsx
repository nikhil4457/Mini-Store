import { Link, useParams } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import { useOrder } from "@/hooks/useOrders";
import { ApiError, getErrorMessage } from "@/api/apiError";
import { formatDate, formatPrice } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import EmptyState from "@/components/common/EmptyState";
import ErrorState from "@/components/common/ErrorState";

export default function OrderConfirmationPage() {
  const { id = "" } = useParams();
  const { data: order, isPending, isError, error, refetch } = useOrder(id);

  if (isPending) {
    return (
      <div className="mx-auto max-w-3xl space-y-4">
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  if (isError) {
    if (error instanceof ApiError && error.status === 404) {
      return (
        <EmptyState
          title="Order not found"
          description="We couldn't find this order."
          action={
            <Button asChild>
              <Link to="/orders">View my orders</Link>
            </Button>
          }
        />
      );
    }
    return (
      <ErrorState message={getErrorMessage(error)} onRetry={() => refetch()} />
    );
  }

  const d = order.delivery;

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="flex flex-col items-center gap-2 text-center">
        <CheckCircle2 className="h-14 w-14 text-green-600 dark:text-green-500" />
        <h1 className="text-3xl font-bold">Thank you, your order is placed!</h1>
        <p className="text-muted-foreground">
          Order <span className="font-medium text-foreground">{order.id}</span>{" "}
          · {formatDate(order.placedAt)}
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Items ordered</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="divide-y">
            {order.items.map((item) => (
              <li key={item.productId} className="flex items-center gap-4 py-3">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-16 w-16 rounded-md object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="font-medium">{item.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {formatPrice(item.price)} × {item.quantity}
                  </p>
                </div>
                <span className="font-medium">
                  {formatPrice(item.lineTotal)}
                </span>
              </li>
            ))}
          </ul>

          <Separator className="my-4" />

          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Subtotal</span>
              <span>{formatPrice(order.subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Shipping</span>
              <span>
                {order.shippingFee === 0
                  ? "Free"
                  : formatPrice(order.shippingFee)}
              </span>
            </div>
            <div className="flex justify-between text-base font-semibold">
              <span>Total</span>
              <span>{formatPrice(order.total)}</span>
            </div>
            <p className="text-muted-foreground">Payment: cash on delivery</p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Delivering to</CardTitle>
        </CardHeader>
        <CardContent className="space-y-1 text-sm">
          <p className="font-medium">{d.fullName}</p>
          <p>{d.addressLine1}</p>
          {d.addressLine2 && <p>{d.addressLine2}</p>}
          <p>
            {d.city}, {d.state} {d.pincode}
          </p>
          <p className="pt-2 text-muted-foreground">
            {d.phone} · {d.email}
          </p>
          {d.deliveryNotes && (
            <p className="pt-2 text-muted-foreground">
              Note: {d.deliveryNotes}
            </p>
          )}
        </CardContent>
      </Card>

      <div className="flex flex-col justify-center gap-3 sm:flex-row">
        <Button asChild size="lg" className="card-hover">
          <Link to="/shop">Continue shopping</Link>
        </Button>
        <Button asChild variant="outline" size="lg" className="card-hover">
          <Link to="/orders">View my orders</Link>
        </Button>
      </div>
    </div>
  );
}
