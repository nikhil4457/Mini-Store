import { Link } from "react-router-dom";
import { LogOut, Package, ShoppingCart, User as UserIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import ThemeToggle from "./ThemeToggle";
import { useAppSelector } from "@/app/hooks";
import { useLogout } from "@/hooks/useAuth";
import { useCart } from "@/hooks/useCart";

export default function Navbar() {
  const user = useAppSelector((s) => s.auth.user);
  const logout = useLogout();
  const { data: cart } = useCart();
  const count = cart?.totalItems ?? 0;

  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-360 items-center justify-between px-4">
        <Link to="/" className="text-xl font-bold">
          Mini Store
        </Link>

        <nav className="flex items-center gap-1 h-full">
          <Button asChild variant="ghost" size="lg">
            <Link to="/shop">Shop</Link>
          </Button>

          <Button
            asChild
            variant="ghost"
            size="icon"
            className="relative size-10"
          >
            <Link to="/cart" aria-label={`Cart, ${count} items`}>
              <ShoppingCart className="h-5 w-5" />
              {count > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-xs font-medium text-primary-foreground">
                  {count}
                </span>
              )}
            </Link>
          </Button>

          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="lg">
                  {user.name.split(" ")[0]}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuLabel className="truncate">
                  {user.email}
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link to="/profile">
                    <UserIcon /> Profile
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/orders">
                    <Package /> My orders
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => logout.mutate()}>
                  <LogOut /> Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              <Button asChild variant="ghost" size="lg">
                <Link to="/login">Sign in</Link>
              </Button>
              <Button asChild size="lg">
                <Link to="/signup">Sign up</Link>
              </Button>
            </>
          )}

          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
