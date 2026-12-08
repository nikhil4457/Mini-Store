import { Link } from "react-router-dom";
import { useOrders } from "@/hooks/useOrders";
import { getErrorMessage } from "@/api/apiError";
import { formatDate, formatPrice } from "@/lib/format";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import EmptyState from "@/components/common/EmptyState";
import ErrorState from "@/components/common/ErrorState";
import { cn } from "cn";
import { HOVER_BG_GRADIENT } from "@/lib/utils";

export default function OrdersPage() {
  const { data: orders, isPending, isError, error, refetch } = useOrders();

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="mb-6 text-3xl font-bold">My orders</h1>

      {isPending && (
        <div className="space-y-4">
          <Skeleton className="h-28 w-full" />
          <Skeleton className="h-28 w-full" />
        </div>
      )}

      {isError && (
        <ErrorState
          message={getErrorMessage(error)}
          onRetry={() => refetch()}
        />
      )}

      {orders && orders.length === 0 && (
        <EmptyState
          title="No orders yet"
          description="When you place an order, it will show up here."
          action={
            <Button asChild>
              <Link to="/shop">Start shopping</Link>
            </Button>
          }
        />
      )}

      {orders && orders.length > 0 && (
        <ul className="space-y-4">
          {orders.map((order) => {
            const units = order.items.reduce((sum, i) => sum + i.quantity, 0);
            return (
              <li key={order.id}>
                <Link to={`/order/${order.id}`} className="block">
                  <Card
                    className={"card-hover bg-transparent " + HOVER_BG_GRADIENT}
                  >
                    <CardContent className="space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-semibold">{order.id}</p>
                          <p className="text-sm text-muted-foreground">
                            {formatDate(order.placedAt)}
                          </p>
                        </div>
                        <Badge variant="secondary" className="capitalize">
                          {order.status}
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex -space-x-2">
                          {order.items.slice(0, 4).map((item) => (
                            <img
                              key={item.productId}
                              src={item.image}
                              alt=""
                              className="h-10 w-10 rounded-full border-2 border-card object-cover"
                            />
                          ))}
                        </div>
                        <p className="text-sm">
                          {units} {units === 1 ? "item" : "items"} ·{" "}
                          <span className="font-semibold">
                            {formatPrice(order.total)}
                          </span>
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
