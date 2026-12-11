"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BagIcon } from "@/components/Icons";
import { cartCount, useCart, useHydrated } from "@/lib/cart";
import { openCartDrawer } from "@/lib/cart-drawer";

// Header cart button. On most pages it opens the slide-over drawer; it is still a real link to /cart
// (works without JavaScript, and on /cart and /checkout it simply navigates).
export default function CartLink() {
  const count = cartCount(useCart());
  const hydrated = useHydrated();
  const pathname = usePathname();

  // Bump the badge whenever the count changes after the first real value.
  const [seen, setSeen] = useState<number | null>(null);
  const [bump, setBump] = useState(0);
  if (hydrated && seen !== count) {
    if (seen !== null) setBump((b) => b + 1);
    setSeen(count);
  }

  return (
    <Link
      href="/cart"
      data-cart-trigger
      aria-label={hydrated ? `Open cart, ${count} ${count === 1 ? "item" : "items"}` : "Open cart"}
      aria-haspopup="dialog"
      onClick={(e) => {
        if (pathname === "/cart" || pathname === "/checkout") return;
        e.preventDefault();
        openCartDrawer();
      }}
      className="press relative inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line bg-mist text-ink hover:bg-cream"
    >
      <BagIcon className="h-5 w-5" />
      {hydrated && (
        <span
          key={bump}
          className={`absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1.5 text-xs font-semibold tabular-nums text-white ${
            bump > 0 ? "animate-bump" : ""
          }`}
        >
          {count}
        </span>
      )}
    </Link>
  );
}
