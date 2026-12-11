"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { TrashIcon } from "@/components/Icons";
import ProductPicture from "@/components/ProductPicture";
import { MAX_QUANTITY, cartCount, cartTotal, removeFromCart, setQuantity, useCart, useHydrated } from "@/lib/cart";
import { closeCartDrawer, useCartDrawerOpen } from "@/lib/cart-drawer";
import { formatPrice } from "@/lib/products";

// Slide-over cart (from the Stitch design). The /cart page still exists and shows the same cart.
export default function CartDrawer() {
  const open = useCartDrawerOpen();
  const items = useCart();
  const hydrated = useHydrated();
  const pathname = usePathname();
  const panel = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const returnTo = useRef<HTMLElement | null>(null);

  // Close on navigation.
  useEffect(() => {
    closeCartDrawer();
  }, [pathname]);

  // Focus handling, Escape, simple focus trap, scroll lock.
  useEffect(() => {
    if (!open) return;
    returnTo.current = document.activeElement as HTMLElement | null;
    closeBtn.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") closeCartDrawer();
      if (e.key !== "Tab" || !panel.current) return;
      const f = panel.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
      if (f.length === 0) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      returnTo.current?.focus?.();
    };
  }, [open]);

  const count = cartCount(items);

  return (
    <>
      <div
        data-open={open}
        onClick={closeCartDrawer}
        aria-hidden="true"
        className={`drawer-scrim fixed inset-0 z-40 bg-ink/40 backdrop-blur-[2px] ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      />
      <div
        ref={panel}
        data-open={open}
        role="dialog"
        aria-modal="true"
        aria-label="Your cart"
        inert={!open}
        className={`drawer-panel fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-white shadow-lift ${
          open ? "visible translate-x-0" : "invisible translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <h2 className="text-xl font-semibold">
            Your cart{hydrated && count > 0 ? <span className="ml-2 text-base text-muted">({count})</span> : null}
          </h2>
          <button
            ref={closeBtn}
            type="button"
            onClick={closeCartDrawer}
            aria-label="Close cart"
            className="press inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-xl hover:bg-mist"
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {!hydrated ? (
            <p role="status" className="text-muted">Loading your cart…</p>
          ) : items.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-5xl" aria-hidden="true">🫙</p>
              <p className="mt-4 text-lg font-semibold">Your cart is empty.</p>
              <p className="mt-1 text-sm text-muted">Pick something tasty from the menu.</p>
              <Link href="/#menu" onClick={closeCartDrawer} className="press btn btn-primary mt-6">
                Browse the menu
              </Link>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => (
                <li key={item.slug} className="flex gap-3 rounded-2xl border border-line p-3">
                  <ProductPicture product={{ ...item, category: "" }} size="thumb" />
                  <div className="flex min-w-0 flex-1 flex-col justify-between gap-2">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="truncate font-semibold">{item.name}</p>
                        <p className="text-sm text-muted">{formatPrice(item.price)} each</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.slug)}
                        aria-label={`Remove ${item.name} from cart`}
                        className="press -mr-2 -mt-2 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-muted hover:text-accent"
                      >
                        <TrashIcon className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="press stepper !h-11 !w-11"
                          disabled={item.quantity <= 1}
                          onClick={() => setQuantity(item.slug, item.quantity - 1)}
                        >
                          −
                        </button>
                        <span className="w-6 text-center font-semibold" aria-label={`Quantity ${item.quantity}`}>
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label={`Increase quantity of ${item.name}`}
                          className="press stepper !h-11 !w-11"
                          disabled={item.quantity >= MAX_QUANTITY}
                          onClick={() => setQuantity(item.slug, item.quantity + 1)}
                        >
                          +
                        </button>
                      </div>
                      <p className="font-semibold">{formatPrice(item.price * item.quantity)}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {hydrated && items.length > 0 && (
          <div className="space-y-3 border-t border-line bg-mist px-5 py-5">
            <p className="flex items-baseline justify-between">
              <span className="font-semibold">Total</span>
              <span className="font-display text-2xl font-semibold text-accent">{formatPrice(cartTotal(items))}</span>
            </p>
            <Link href="/checkout" onClick={closeCartDrawer} className="press btn btn-primary w-full text-lg">
              Checkout
            </Link>
            <Link href="/cart" onClick={closeCartDrawer} className="press btn btn-ghost w-full">
              View full cart
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
