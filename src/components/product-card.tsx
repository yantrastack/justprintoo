import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { QUOTE_URL } from "@/components/whatsapp-bar";
import type { Product } from "@/lib/products";

const frame = "relative aspect-[700/780] overflow-hidden rounded-[18px] border";

function Corner() {
  return (
    <span className="absolute right-2.5 top-2.5 grid h-[42px] w-[42px] place-items-center rounded-full bg-gold text-navy transition-transform duration-300 group-hover:rotate-45">
      <ArrowUpRight className="h-5 w-5" />
    </span>
  );
}

export function ProductCard({ product: p }: { product: Product }) {
  return (
    <Link
      to="/products/$slug"
      params={{ slug: p.slug }}
      className="rise group block"
    >
      <div className={`${frame} bg-white`}>
        <img
          src={p.image}
          alt=""
          loading="lazy"
          width={700}
          height={812}
          className="h-full w-full object-contain transition-transform duration-700 group-hover:scale-105"
        />
        <Corner />
      </div>
      <h3 className="mt-3 text-lg font-semibold leading-tight text-navy">
        {p.name}
      </h3>
      <p className="mt-1 text-sm text-muted-foreground">{p.tagline}</p>
    </Link>
  );
}

/** Fills the last place in the grid after the 11 products. */
export function AskCard() {
  return (
    <a
      href={QUOTE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="rise group block"
    >
      <div
        className={`${frame} grid content-center bg-[linear-gradient(150deg,var(--navy-light),var(--navy))] p-[18px] font-display text-[clamp(1.3rem,2.6vw,2rem)] font-semibold leading-[1.1] text-white`}
      >
        Need something else?
        <Corner />
      </div>
      <h3 className="mt-3 text-lg font-semibold leading-tight text-navy">
        Ask us
      </h3>
      <p className="mt-1 text-sm text-muted-foreground">
        Send your idea on WhatsApp
      </p>
    </a>
  );
}
