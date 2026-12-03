import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PRODUCTS } from "@/lib/products";
import { swipeHandlers } from "@/lib/swipe";
import { cn } from "@/lib/utils";

const INTERVAL_MS = 3200;
const N = PRODUCTS.length;
const arrow =
  "grid h-[50px] w-[50px] place-items-center rounded-full border border-navy bg-white text-navy";

/** 3D row with one design per product. The front card opens the product; side cards come to the front. */
export function DesignCarousel({ playing }: { playing: boolean }) {
  const [current, setCurrent] = useState(0);
  const [held, setHeld] = useState(false);
  const go = (step: number) => setCurrent((c) => (c + step + N) % N);
  const swipe = useRef(swipeHandlers(go)).current;

  useEffect(() => {
    if (!playing || held) return;
    const id = window.setTimeout(() => go(1), INTERVAL_MS);
    return () => window.clearTimeout(id);
  }, [playing, held, current]);

  return (
    <div
      // Touch also fires mouse-enter but never leaves, which would stop the row for good.
      onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={(e) => e.target.matches(":focus-visible") && setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      <div
        className="relative mt-5 h-[470px] touch-pan-y overflow-hidden [perspective:1300px]"
        {...swipe}
      >
        {PRODUCTS.map((p, i) => {
          let d = (i - current + N) % N;
          if (d > N / 2) d -= N;
          const away = Math.abs(d);
          const hidden = away > 2;
          return (
            <Link
              key={p.slug}
              to="/products/$slug"
              params={{ slug: p.slug }}
              draggable={false}
              onClick={(e) => {
                if (away === 0) return;
                e.preventDefault();
                setCurrent(i);
              }}
              tabIndex={hidden ? -1 : undefined}
              aria-hidden={hidden}
              className={cn(
                "absolute left-1/2 top-3.5 w-[min(290px,74vw)] overflow-hidden rounded-[20px] border bg-white text-navy shadow-elegant [transition:transform_.9s_cubic-bezier(.2,.8,.2,1),opacity_.9s] motion-reduce:[transition:none]",
                away === 0 && "border-2 border-gold",
                hidden && "pointer-events-none opacity-0",
              )}
              style={{
                transform: `translateX(calc(-50% + ${d * 88}%)) translateZ(${-away * 130}px) rotateY(${d * -32}deg)`,
                zIndex: 9 - away,
              }}
            >
              <img
                src={p.gallery[1]}
                alt=""
                width={700}
                height={812}
                loading="lazy"
                draggable={false}
                className="aspect-[700/812] w-full bg-white object-contain"
              />
              <span className="block border-t px-4 pb-4 pt-3 font-display text-lg font-semibold leading-tight">
                {p.name}
                <span className="mt-1 block font-sans text-sm tracking-normal text-ink">
                  See {p.gallery.length} designs
                </span>
              </span>
            </Link>
          );
        })}
      </div>
      <div className="flex items-center justify-center gap-3.5">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Previous design"
          className={arrow}
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <span className="min-w-16 text-center font-semibold tabular-nums text-navy">
          {current + 1} / {N}
        </span>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Next design"
          className={arrow}
        >
          <ArrowRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
