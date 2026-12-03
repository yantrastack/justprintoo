import { Link } from "@tanstack/react-router";
import { Menu, Phone, ShoppingCart, X } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/lib/cart-store";
import { BRAND, PHONE_DISPLAY, TEL_URL } from "@/lib/contact";
import logoColor from "@/assets/brand/logo-color.webp";

const NAV = [
  { label: "Home", to: "/" },
  { label: "Products", to: "/products" },
  { label: "Designs", to: "/", hash: "designs" },
  { label: "About us", to: "/", hash: "about" },
  { label: "Contact us", to: "/", hash: "contact" },
] as const;

const icon = "grid h-11 w-11 shrink-0 place-items-center rounded-full";

export function AppHeader() {
  const { count } = useCart();
  const [open, setOpen] = useState(false);

  const links = (className: string) =>
    NAV.map((n) => (
      <Link
        key={n.label}
        to={n.to}
        hash={"hash" in n ? n.hash : undefined}
        // Section links share "/" with Home, so only real pages show as current.
        activeOptions={{
          exact: n.to === "/",
          includeHash: n.to === "/",
          includeSearch: false,
        }}
        onClick={() => setOpen(false)}
        className={className}
      >
        {n.label}
      </Link>
    ));

  return (
    <header
      className="sticky top-0 z-40 bg-white"
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
    >
      <div className="mx-auto flex max-w-[1300px] items-center gap-2 px-3 py-2 sm:gap-2.5 sm:px-[18px]">
        <Link to="/" onClick={() => setOpen(false)} className="mr-auto min-w-0">
          <img
            src={logoColor}
            alt={`${BRAND}, A Complete Printing Hub`}
            width={600}
            height={266}
            className="h-auto w-[158px] lg:w-[194px]"
          />
        </Link>

        <nav aria-label="Main" className="mr-auto hidden gap-1 lg:flex">
          {links(
            "rounded-full px-4 py-2 font-semibold text-navy transition-colors hover:bg-tint aria-[current=page]:bg-tint",
          )}
        </nav>

        <Link
          to="/cart"
          aria-label={`Cart, ${count} items`}
          className={`${icon} relative border text-navy`}
        >
          <ShoppingCart className="h-5 w-5" />
          {count > 0 && (
            <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-gold px-1 text-xs font-bold text-navy">
              {count}
            </span>
          )}
        </Link>
        <a
          href={TEL_URL}
          aria-label={`Call ${PHONE_DISPLAY}`}
          className={`${icon} bg-navy font-bold text-white lg:flex lg:w-auto lg:items-center lg:gap-2 lg:px-5`}
        >
          <Phone className="h-[18px] w-[18px]" />
          <span className="hidden lg:inline">{PHONE_DISPLAY}</span>
        </a>
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
          className={`${icon} border text-navy lg:hidden`}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      <div className="h-[3px] bg-[linear-gradient(90deg,var(--navy),var(--teal),var(--gold),var(--teal),var(--navy))]" />

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Menu"
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-90px)] overflow-y-auto bg-navy px-[18px] pb-5 pt-2 text-white animate-in fade-in slide-in-from-top-3 motion-reduce:animate-none lg:hidden"
        >
          {links(
            "block border-b border-white/15 py-3 font-display text-2xl font-semibold",
          )}
        </nav>
      )}
    </header>
  );
}
