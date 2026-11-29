import { NavLink, Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-20 bg-surface border-b border-line">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        {/* برند / لوگو با Link */}
        <Link
          to="/"
          className="text-lg font-bold tracking-tight text-ink hover:text-brand transition-colors flex items-center gap-2"
        >
          <span className="inline-block w-2.5 h-2.5 rounded-full bg-brand" />
          <span>Veloce Store</span>
        </Link>

        {/* لینک‌های اصلی با NavLink */}
        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-2 sm:gap-6"
        >
          <NavLink
            to="/"
            className="px-3 py-1.5 rounded-lg text-sm font-medium text-ink hover:text-brand hover:bg-brand-soft transition-colors"
          >
            Home
          </NavLink>

          <NavLink
            to="/products"
            className="px-3 py-1.5 rounded-lg text-sm font-medium text-ink hover:text-brand hover:bg-brand-soft transition-colors"
          >
            Products
          </NavLink>

          <NavLink
            to="/cart"
            className="px-3 py-1.5 rounded-lg text-sm font-medium text-ink hover:text-brand hover:bg-brand-soft transition-colors inline-flex items-center gap-1.5"
          >
            <span>Cart</span>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-brand-soft text-brand">
              0
            </span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
