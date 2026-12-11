import Link from "next/link";
import Logo from "@/components/Logo";

export default function Footer() {
  return (
    <footer id="visit" className="border-t border-line bg-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 sm:grid-cols-[1.4fr_1fr_1fr] sm:px-8 lg:px-12">
        <div>
          <Logo className="text-ink" />
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
            Specialty coffee roastery and neighborhood cafe in Zamalek, Cairo.
          </p>
        </div>
        <div>
          <h2 className="font-display text-xs font-semibold uppercase tracking-widest text-ink">Roastery &amp; hours</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            14 Brazil Street, Zamalek, Cairo
            <br />
            Daily, 7:00 AM to 11:00 PM
          </p>
        </div>
        <div>
          <h2 className="font-display text-xs font-semibold uppercase tracking-widest text-ink">Explore</h2>
          <ul className="mt-3 space-y-1 text-sm text-muted">
            <li>
              <Link href="/#menu" className="inline-flex min-h-11 items-center hover:text-accent">
                Menu
              </Link>
            </li>
            <li>
              <Link href="/#story" className="inline-flex min-h-11 items-center hover:text-accent">
                Our craft
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <p className="mx-auto max-w-7xl px-5 py-5 text-xs text-muted sm:px-8 lg:px-12">
          Demo store for a workshop. Prices in Egyptian pounds. Freshly roasted in Egypt.
        </p>
      </div>
    </footer>
  );
}
