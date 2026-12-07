import { useState } from "react";
import { useCategories } from "@/hooks/useProducts";
import { formatPrice } from "@/lib/format";
import type { ProductFilters } from "@/types";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Slider } from "@/components/ui/slider";

// Normally set to a bit above the most expensive product
const PRICE_CEILING = 10000;

interface PriceRangeProps {
  min: number;
  max: number;
  onCommit: (min: number, max: number) => void;
}

function PriceRange({ min, max, onCommit }: PriceRangeProps) {
  // Local state while dragging; the URL only updates when the user lets go
  const [range, setRange] = useState<number[]>([min, max]);

  return (
    <div className="space-y-3">
      <Slider
        min={0}
        max={PRICE_CEILING}
        step={100}
        value={range}
        onValueChange={setRange}
        onValueCommit={([lo, hi]) => onCommit(lo, hi)}
        aria-label="Price range"
      />
      <p className="text-sm text-muted-foreground">
        {formatPrice(range[0])} to {formatPrice(range[1])}
        {range[1] >= PRICE_CEILING && "+"}
      </p>
    </div>
  );
}

interface FilterPanelProps {
  filters: ProductFilters;
  activeCount: number;
  onChange: (patch: Partial<ProductFilters>) => void;
  onClear: () => void;
}

export default function FilterPanel({
  filters,
  activeCount,
  onChange,
  onClear,
}: FilterPanelProps) {
  const { data: categories, isPending, isError } = useCategories();

  const min = Math.min(Number(filters.minPrice) || 0, PRICE_CEILING);
  const max = filters.maxPrice
    ? Math.min(Number(filters.maxPrice), PRICE_CEILING)
    : PRICE_CEILING;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold">Filters</h2>
        {activeCount > 0 && (
          <Button
            variant="link"
            size="sm"
            className="h-auto p-0"
            onClick={onClear}
          >
            Clear all
          </Button>
        )}
      </div>

      <section className="space-y-2">
        <h3 className="text-sm font-medium">Category</h3>
        {isPending && (
          <div className="space-y-2">
            <Skeleton className="h-8 w-full" />
            <Skeleton className="h-8 w-full" />
            <Skeleton className="h-8 w-full" />
          </div>
        )}
        {isError && (
          <p className="text-sm text-destructive">Couldn't load categories.</p>
        )}
        {categories && (
          <div className="flex flex-col gap-1">
            <Button
              variant={filters.category ? "ghost" : "secondary"}
              className="justify-start"
              onClick={() => onChange({ category: "" })}
            >
              All products
            </Button>
            {categories.map((c) => (
              <Button
                key={c.name}
                variant={filters.category === c.name ? "secondary" : "ghost"}
                className="justify-between"
                onClick={() => onChange({ category: c.name })}
              >
                <span>{c.name}</span>
                <span className="text-xs text-muted-foreground">{c.count}</span>
              </Button>
            ))}
          </div>
        )}
      </section>

      <Separator />

      <section className="space-y-3">
        <h3 className="text-sm font-medium">Price</h3>
        {/* key remounts the slider when the URL values change (e.g. after "Clear all") */}
        <PriceRange
          key={`${min}-${max}`}
          min={min}
          max={max}
          onCommit={(lo, hi) =>
            onChange({
              minPrice: lo > 0 ? String(lo) : "",
              maxPrice: hi < PRICE_CEILING ? String(hi) : "",
            })
          }
        />
      </section>

      <Separator />

      <section className="space-y-2">
        <h3 className="text-sm font-medium">Rating</h3>
        <Select
          value={filters.minRating || "any"}
          onValueChange={(v) => onChange({ minRating: v === "any" ? "" : v })}
        >
          <SelectTrigger className="w-full" aria-label="Minimum rating">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="any">Any rating</SelectItem>
            <SelectItem value="4.5">4.5 stars and up</SelectItem>
            <SelectItem value="4">4 stars and up</SelectItem>
            <SelectItem value="3">3 stars and up</SelectItem>
          </SelectContent>
        </Select>
      </section>

      <Separator />

      <div className="flex items-center gap-2">
        <Checkbox
          id="inStock"
          checked={filters.inStock === "true"}
          onCheckedChange={(checked) =>
            onChange({ inStock: checked === true ? "true" : "" })
          }
        />
        <Label htmlFor="inStock">In stock only</Label>
      </div>
    </div>
  );
}
