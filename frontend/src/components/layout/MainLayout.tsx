import { Suspense } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import MusicToggle from "./MusicToggle";
import Spinner from "@/components/common/Spinner";
import backgroundDoodle from "@/assets/background-doodle.png";

export default function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      {/* doodle wallpaper sits behind all page content */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 opacity-10 blur-[3px]"
        style={{
          backgroundImage: `url(${backgroundDoodle})`,
        }}
      />
      <Navbar />
      <main className="mx-auto w-full max-w-400 flex-1 px-4 py-8">
        <Suspense
          fallback={
            <div
              className="flex justify-center py-24"
              role="status"
              aria-label="Loading page"
            >
              <Spinner className="h-8 w-8" />
            </div>
          }
        >
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <MusicToggle />
    </div>
  );
}
