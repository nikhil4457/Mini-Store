import { Link } from "react-router-dom";
import {
  Dumbbell,
  Headphones,
  Shirt,
  Sofa,
  Tag,
  type LucideIcon,
} from "lucide-react";
import { useCategories } from "@/hooks/useProducts";
import { getErrorMessage } from "@/api/apiError";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import ErrorState from "@/components/common/ErrorState";
import { useTheme } from "next-themes";
import { cn } from "cn";

// The API has no category images, so we map names to icons (with a fallback)
const ICONS: Record<string, LucideIcon> = {
  Electronics: Headphones,
  Fashion: Shirt,
  "Home & Living": Sofa,
  "Fitness & Outdoors": Dumbbell,
};

export default function CategoryCards() {
  const {
    data: categories,
    isPending,
    isError,
    error,
    refetch,
  } = useCategories();

  const { resolvedTheme } = useTheme();

  return (
    <section className="space-y-6">
      <h2 className="text-2xl font-bold font-dafora tracking-wider">
        Shop by category
      </h2>

      {isPending && (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {Array.from({ length: 4 }, (_, i) => (
            <Skeleton key={i} className="h-32 w-full" />
          ))}
        </div>
      )}

      {isError && (
        <ErrorState
          message={getErrorMessage(error)}
          onRetry={() => refetch()}
        />
      )}

      {categories && (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4  p-2">
          {categories.map((c) => {
            const Icon = ICONS[c.name] ?? Tag;
            // URLSearchParams encodes the "&" in "Home & Living"
            const to = `/shop?${new URLSearchParams({ category: c.name }).toString()}`;
            return (
              <Link key={c.name} to={to} className="group">
                <Card
                  className={cn(
                    "items-center gap-2 px-4 py-6 text-center card-hover bg-transparent",
                    resolvedTheme == "dark"
                      ? "hover:bg-linear-to-br hover:from-gray-900/75  hover:via-gray-800/65 hover:to-gray-700/65"
                      : "hover:bg-linear-to-br hover:from-amber-300/65  hover:via-amber-100/65 hover:to-amber-50/65",
                  )}
                >
                  <Icon className="h-8 w-8 text-primary" />
                  <h3 className="font-medium">{c.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    {c.count} products
                  </p>
                </Card>
              </Link>
            );
          })}
        </div>
      )}
    </section>
  );
}
