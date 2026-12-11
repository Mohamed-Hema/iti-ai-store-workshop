import { Suspense } from "react";
import Link from "next/link";
import CartLink from "@/components/CartLink";
import Logo from "@/components/Logo";

const linkClass =
  "press inline-flex min-h-11 shrink-0 items-center rounded-full px-3 text-sm font-semibold text-muted hover:text-ink";

export default function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
        <Link href="/" aria-label="Bean & Byte, home" className="inline-flex min-h-11 shrink-0 items-center rounded-full">
          <Logo className="text-lg" />
        </Link>
        <nav aria-label="Main" className="flex shrink-0 items-center gap-1 sm:gap-4">
          <Link href="/#menu" className={linkClass}>
            Menu
          </Link>
          <Link href="/#story" className={`${linkClass} max-sm:hidden`}>
            Our craft
          </Link>
          <Suspense fallback={<span className="inline-block h-11 w-11" />}>
            <CartLink />
          </Suspense>
        </nav>
      </div>
    </header>
  );
}
