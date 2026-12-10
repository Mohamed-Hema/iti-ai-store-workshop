import Link from "next/link";
import CartLink from "@/components/CartLink";

export default function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-cream/95 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link href="/" className="rounded-md font-display text-xl font-bold">
          <span aria-hidden="true">☕ </span>Bean &amp; Byte
        </Link>
        <CartLink />
      </div>
    </header>
  );
}
