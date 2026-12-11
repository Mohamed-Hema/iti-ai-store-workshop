import { useSyncExternalStore } from "react";

// Tiny external store for "is the cart drawer open?". The header button opens it, CartDrawer renders it.
let open = false;
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((l) => l());
}

export function openCartDrawer() {
  open = true;
  emit();
}

export function closeCartDrawer() {
  open = false;
  emit();
}

export function useCartDrawerOpen(): boolean {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => open,
    () => false,
  );
}
