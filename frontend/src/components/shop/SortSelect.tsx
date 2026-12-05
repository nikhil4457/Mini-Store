import type { SortOption } from "@/types";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface SortSelectProps {
  value: SortOption | "";
  onChange: (value: SortOption | "") => void;
}

// Radix's <SelectItem> can't have an empty value, so "default" stands in for "no sort"
export default function SortSelect({ value, onChange }: SortSelectProps) {
  return (
    <Select
      value={value || "default"}
      onValueChange={(v) => onChange(v === "default" ? "" : (v as SortOption))}
    >
      <SelectTrigger className="w-full sm:w-48" aria-label="Sort products">
        <SelectValue placeholder="Sort by" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="default">Default</SelectItem>
        <SelectItem value="price-asc">Price: low to high</SelectItem>
        <SelectItem value="price-desc">Price: high to low</SelectItem>
        <SelectItem value="rating">Top rated</SelectItem>
        <SelectItem value="name-asc">Name: A to Z</SelectItem>
      </SelectContent>
    </Select>
  );
}
