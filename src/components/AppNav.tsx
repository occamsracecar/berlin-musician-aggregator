import Link from "next/link";
import { Suspense } from "react";
import { BrowseNavControls } from "@/components/BrowseNavControls";
import { NavAuth } from "@/components/NavAuth";
import { SiteLogo } from "@/components/SiteLogo";

type AppNavProps = {
  active: "browse" | "submit";
  /** When false, hides search/filters (legal, login). Default true. */
  showBrowseControls?: boolean;
  /** Sticky nav; defaults to true when browse controls are shown. */
  sticky?: boolean;
};

/**
 * Top navigation with optional sticky search bar and listing filters.
 */
export function AppNav({
  active,
  showBrowseControls = true,
  sticky = showBrowseControls,
}: AppNavProps) {
  const tabClassName = (isActive: boolean) =>
    [
      "rounded-lg px-3 py-2.5 text-center text-sm font-medium transition sm:px-4",
      isActive
        ? "bg-violet-600 text-white"
        : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900",
    ].join(" ");

  return (
    <nav
      className={[
        "overflow-visible border-b border-zinc-200 bg-white",
        sticky
          ? "sticky top-0 z-30 bg-white/95 shadow-sm backdrop-blur supports-[backdrop-filter]:bg-white/90"
          : "relative z-30",
      ].join(" ")}
    >
      <div className="mx-auto flex w-full min-w-0 max-w-7xl flex-col gap-3 px-4 py-3 sm:px-6">
        <div className="flex w-full min-w-0 items-center gap-2 sm:gap-3">
          <SiteLogo size="nav" />
          <div className="flex min-w-0 flex-1 items-center gap-2">
            <div className="flex min-w-0 flex-1 gap-2">
              <Link href="/" className={tabClassName(active === "browse")}>
                <span className="sm:hidden">Entdecken</span>
                <span className="hidden sm:inline">Inserate durchsuchen</span>
              </Link>
              <Link href="/submit" className={tabClassName(active === "submit")}>
                <span className="sm:hidden">Aufgeben</span>
                <span className="hidden sm:inline">Inserat aufgeben</span>
              </Link>
            </div>
            <NavAuth />
          </div>
        </div>

        {showBrowseControls ? (
          <div className="relative z-40 w-full min-w-0 overflow-visible">
            <Suspense
              fallback={
                <div className="flex w-full flex-col gap-2">
                  <div className="h-10 w-full animate-pulse rounded-lg bg-zinc-100" />
                  <div className="h-10 w-full animate-pulse rounded-lg bg-zinc-100 sm:hidden" />
                </div>
              }
            >
              <BrowseNavControls />
            </Suspense>
          </div>
        ) : null}
      </div>
    </nav>
  );
}
