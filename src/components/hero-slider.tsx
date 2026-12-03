import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { QUOTE_URL } from "@/components/whatsapp-bar";
import { PRODUCTS } from "@/lib/products";
import { swipeHandlers } from "@/lib/swipe";
import { cn } from "@/lib/utils";
import s01 from "@/assets/slides/01-1600.webp";
import s01sm from "@/assets/slides/01-800.webp";
import s02 from "@/assets/slides/02-1600.webp";
import s02sm from "@/assets/slides/02-800.webp";
import s03 from "@/assets/slides/03-1600.webp";
import s03sm from "@/assets/slides/03-800.webp";
import s04 from "@/assets/slides/04-1600.webp";
import s04sm from "@/assets/slides/04-800.webp";
import s05 from "@/assets/slides/05-1600.webp";
import s05sm from "@/assets/slides/05-800.webp";

const SLIDES = [
  {
    src: s02,
    small: s02sm,
    alt: "Printed t-shirts and caps on a workshop table",
  },
  {
    src: s03,
    small: s03sm,
    alt: "Photo frames in different sizes and finishes",
  },
  {
    src: s04,
    small: s04sm,
    alt: "Hospital file folders, invoice pads and colour flyers",
  },
  {
    src: s05,
    small: s05sm,
    alt: "Printed mugs, key-chains and gifts on a workshop table",
  },
  {
    src: s01,
    small: s01sm,
    alt: "Hospital patient files, bill books and pamphlets",
  },
];

const INTERVAL_MS = 5000;

type Props = { playing: boolean; onTogglePlay: () => void };

export function HeroSlider({ playing, onTogglePlay }: Props) {
  const [index, setIndex] = useState(0);
  const go = (step: number) =>
    setIndex((i) => (i + step + SLIDES.length) % SLIDES.length);
  const swipe = useRef(swipeHandlers(go)).current;

  // Depending on index restarts the timer after a swipe or tap.
  useEffect(() => {
    if (!playing) return;
    const id = window.setTimeout(() => go(1), INTERVAL_MS);
    return () => window.clearTimeout(id);
  }, [playing, index]);

  return (
    <div className="grid overflow-hidden rounded-[26px] bg-tint shadow-[0_34px_60px_-44px_var(--navy)] lg:grid-cols-[1.65fr_1fr]">
      <div
        role="group"
        aria-label="Our printing work"
        className="relative aspect-[16/10] min-w-0 touch-pan-y overflow-hidden bg-navy lg:aspect-auto lg:min-h-[480px]"
        {...swipe}
      >
        {SLIDES.map((s, i) => (
          <img
            key={s.src}
            src={s.src}
            srcSet={`${s.small} 800w, ${s.src} 1600w`}
            sizes="(min-width: 1024px) 800px, 100vw"
            alt={s.alt}
            aria-hidden={i !== index}
            fetchPriority={i === 0 ? "high" : "low"}
            className={cn(
              "absolute inset-0 h-full w-full object-cover [transition:opacity_1s,transform_6s_linear] motion-reduce:[transition:none]",
              i === index ? "opacity-100" : "scale-[1.08] opacity-0",
            )}
          />
        ))}
        <div className="absolute bottom-2.5 left-2.5 flex items-center rounded-full bg-navy/85 px-2 text-white">
          {SLIDES.map((s, i) => (
            <button
              key={s.src}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === index}
              className="grid h-11 min-w-7 place-items-center"
            >
              <span
                className={cn(
                  "h-2.5 rounded-full transition-all",
                  i === index ? "w-6 bg-gold" : "w-2.5 bg-white/50",
                )}
              />
            </button>
          ))}
          <button
            type="button"
            onClick={onTogglePlay}
            className="h-11 px-2 text-sm font-semibold"
          >
            {playing ? "Pause" : "Play"}
          </button>
        </div>
      </div>

      <div className="min-w-0 self-center px-5 pb-6 pt-6 lg:px-8 lg:py-8">
        <p className="eyebrow">Printing press in Warangal</p>
        <h1 className="text-balance text-[clamp(2rem,3.5vw,3.1rem)] font-bold leading-[1.12] text-navy">
          Wear it, hang it, hand it out.{" "}
          <span className="text-ink">We print it.</span>
        </h1>
        <p className="mt-3 text-muted-foreground">
          T-shirts, flex banners, visiting cards, bill books and more, made for
          your shop, event or family function.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link to="/products" className="btn-gold flex-[1_1_180px]">
            See our products
          </Link>
          <a
            href={QUOTE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-navy flex-[1_1_180px]"
          >
            Get a quote
          </a>
        </div>
        <div
          aria-hidden="true"
          className="mt-5 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%_90%,transparent)]"
        >
          <div
            className={cn(
              "flex w-max animate-strip motion-reduce:animate-none",
              !playing && "[animation-play-state:paused]",
            )}
          >
            {[...PRODUCTS, ...PRODUCTS].map((p, i) => (
              <img
                key={i}
                src={p.image}
                alt=""
                width={78}
                height={90}
                fetchPriority="low"
                className="mr-3 h-[90px] w-[78px] max-w-none rounded-[10px] bg-white object-contain"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
