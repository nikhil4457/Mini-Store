import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LogOut,
  Menu,
  Package,
  ShoppingCart,
  User as UserIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import ThemeToggle from "./ThemeToggle";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import { useLogout } from "@/hooks/useAuth";
import { useCart } from "@/hooks/useCart";
import { setMobileMenuOpen } from "@/store/uiSlice";

export default function Navbar() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((s) => s.auth.user);
  const menuOpen = useAppSelector((s) => s.ui.mobileMenuOpen);
  const logout = useLogout();
  const { data: cart } = useCart();
  const { pathname } = useLocation();
  const count = cart?.totalItems ?? 0;

  // Close the mobile menu whenever the page changes
  useEffect(() => {
    dispatch(setMobileMenuOpen(false));
  }, [pathname, dispatch]);

  return (
    <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-400 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="lg"
            className="md:hidden"
            aria-label="Open menu"
            onClick={() => dispatch(setMobileMenuOpen(true))}
          >
            <Menu className="h-5 w-5" />
          </Button>
          <Link
            to="/"
            className="text-xl font-bold font-matcha-squishy tracking-widest"
          >
            Mini Store
          </Link>
        </div>

        <nav className="flex items-center gap-2">
          {/* Desktop-only links */}
          <Button
            asChild
            variant="ghost"
            size="lg"
            className="hidden md:inline-flex"
          >
            <Link to="/shop" className="text-xl">
              Shop
            </Link>
          </Button>

          <Button
            asChild
            variant="ghost"
            size="lg"
            className="relative text-xl"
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

          <div className="hidden items-center gap-1 md:flex">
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
          </div>
          <ThemeToggle />
        </nav>
      </div>

      {/* Mobile menu */}
      <Sheet
        open={menuOpen}
        onOpenChange={(open) => dispatch(setMobileMenuOpen(open))}
      >
        <SheetContent side="left" className="w-72">
          <SheetHeader>
            <SheetTitle>Mini Store</SheetTitle>
          </SheetHeader>

          <div className="flex flex-col gap-1 px-4">
            <Button asChild variant="ghost" className="justify-start">
              <Link to="/shop">Shop</Link>
            </Button>

            {user ? (
              <>
                <p className="mt-4 truncate px-3 text-sm text-muted-foreground">
                  {user.email}
                </p>
                <Button asChild variant="ghost" className="justify-start">
                  <Link to="/profile">
                    <UserIcon /> Profile
                  </Link>
                </Button>
                <Button asChild variant="ghost" className="justify-start">
                  <Link to="/orders">
                    <Package /> My orders
                  </Link>
                </Button>
                <Button
                  variant="ghost"
                  className="justify-start"
                  onClick={() => {
                    dispatch(setMobileMenuOpen(false));
                    logout.mutate();
                  }}
                >
                  <LogOut /> Sign out
                </Button>
              </>
            ) : (
              <>
                <Button asChild variant="ghost" className="justify-start">
                  <Link to="/login">Sign in</Link>
                </Button>
                <Button asChild className="mt-2">
                  <Link to="/signup">Sign up</Link>
                </Button>
              </>
            )}
          </div>
        </SheetContent>
      </Sheet>
    </header>
  );
}
