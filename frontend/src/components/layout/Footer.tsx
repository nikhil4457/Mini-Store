// import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t bg-muted/40">
      <div className="mx-auto grid max-w-400 gap-6 px-5 py-5 sm:grid-cols-2">
        <div className="space-y-2">
          <p className="text-lg font-bold">Mini Store</p>
          <p className="max-w-xs text-sm text-muted-foreground">
            A small, curated range of everyday things. Free shipping over ₹999,
            pay on delivery.
          </p>
        </div>
        {/* <nav className="flex flex-col gap-2 text-sm sm:items-end">
          <Link to="/shop" className="hover:underline">
            Shop
          </Link>
          <Link to="/cart" className="hover:underline">
            Cart
          </Link>
          <Link to="/orders" className="hover:underline">
            My orders
          </Link>
        </nav> */}
      </div>
      <div className="border-t py-3 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Mini Store. Made by Nikhil Soni.
      </div>
    </footer>
  );
}
