import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";

interface PriceTagProps {
  price: number;
  originalPrice?: number;
  className?: string;
}

export function discountPercent(price: number, originalPrice?: number): number {
  if (!originalPrice || originalPrice <= price) return 0;
  return Math.round((1 - price / originalPrice) * 100);
}

export default function PriceTag({
  price,
  originalPrice,
  className,
}: PriceTagProps) {
  const off = discountPercent(price, originalPrice);
  return (
    <div className={cn("flex flex-wrap items-baseline gap-2", className)}>
      <span className="text-lg font-semibold">{formatPrice(price)}</span>
      {off > 0 && originalPrice && (
        <>
          <span className="text-sm text-muted-foreground line-through">
            {formatPrice(originalPrice)}
          </span>
          <span className="text-sm font-medium text-green-600 dark:text-green-500">
            {off}% off
          </span>
        </>
      )}
    </div>
  );
}
