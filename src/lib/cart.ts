import { useSyncExternalStore } from "react";

export type CartItem = {
  slug: string;
  name: string;
  price: number;
  quantity: number;
  emoji: string;
  image_url: string | null;
};

const KEY = "bean-byte-cart";
const MAX_QTY = 20;
const EMPTY: CartItem[] = [];

const listeners = new Set<() => void>();
let cachedRaw: string | null = null;
let cachedItems: CartItem[] = EMPTY;

function isItem(x: unknown): x is CartItem {
  const i = x as CartItem;
  return (
    !!i &&
    typeof i.slug === "string" &&
    typeof i.name === "string" &&
    typeof i.price === "number" &&
    typeof i.quantity === "number" &&
    i.quantity > 0
  );
}

function getSnapshot(): CartItem[] {
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(KEY);
  } catch {
    return EMPTY;
  }
  if (raw === cachedRaw) return cachedItems;
  cachedRaw = raw;
  try {
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    cachedItems = Array.isArray(parsed) ? parsed.filter(isItem) : EMPTY;
  } catch {
    cachedItems = EMPTY;
  }
  return cachedItems;
}

function getServerSnapshot(): CartItem[] {
  return EMPTY;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY || e.key === null) listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function write(items: CartItem[]) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(items));
  } catch {
    // storage unavailable: ignore
  }
  listeners.forEach((l) => l());
}

export function useCart(): CartItem[] {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function addToCart(item: Omit<CartItem, "quantity">, quantity: number) {
  const items = [...getSnapshot()];
  const i = items.findIndex((x) => x.slug === item.slug);
  if (i >= 0) {
    items[i] = { ...items[i], quantity: Math.min(MAX_QTY, items[i].quantity + quantity) };
  } else {
    items.push({ ...item, quantity: Math.min(MAX_QTY, quantity) });
  }
  write(items);
}

export function setQuantity(slug: string, quantity: number) {
  const q = Math.min(MAX_QTY, quantity);
  write(
    getSnapshot()
      .map((x) => (x.slug === slug ? { ...x, quantity: q } : x))
      .filter((x) => x.quantity > 0),
  );
}

export function removeFromCart(slug: string) {
  write(getSnapshot().filter((x) => x.slug !== slug));
}

export function clearCart() {
  write([]);
}

export const MAX_QUANTITY = MAX_QTY;

export function cartCount(items: CartItem[]): number {
  return items.reduce((n, x) => n + x.quantity, 0);
}

export function cartTotal(items: CartItem[]): number {
  return items.reduce((n, x) => n + x.price * x.quantity, 0);
}

const noopSubscribe = () => () => {};

// false on the server and during hydration, true once running in the browser.
export function useHydrated(): boolean {
  return useSyncExternalStore(noopSubscribe, () => true, () => false);
}
