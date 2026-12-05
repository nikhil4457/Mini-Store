// components/layout/Navbar.tsx  (minimal for now; cart badge, user menu and mobile sheet come later)
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import ThemeToggle from "./ThemeToggle";
import { useAppSelector } from "@/app/hooks";

export default function Navbar() {
  const user = useAppSelector((s) => s.auth.user);

  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <Link to="/" className="text-lg font-bold">
          Mini Store
        </Link>
        <nav className="flex items-center gap-2">
          <Button asChild variant="ghost">
            <Link to="/shop">Shop</Link>
          </Button>
          {user ? (
            <Button asChild variant="ghost">
              <Link to="/profile">{user.name}</Link>
            </Button>
          ) : (
            <Button asChild variant="ghost">
              <Link to="/login">Sign in</Link>
            </Button>
          )}
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
