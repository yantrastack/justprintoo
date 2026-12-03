import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { PRODUCTS } from "@/lib/products";
import shivaImg from "@/assets/team/shiva-kumar.webp";
import ganeshImg from "@/assets/team/ganesh.webp";
import maheshImg from "@/assets/team/mahesh.webp";
import nagarajuImg from "@/assets/team/nagaraju.webp";
import { UrgentRequestBar } from "@/components/urgent-request";
import { HeroSlider } from "@/components/hero-slider";
import { DesignCarousel } from "@/components/design-carousel";
import { AskCard, ProductCard } from "@/components/product-card";
import { QUOTE_URL } from "@/components/whatsapp-bar";
import { BRAND } from "@/lib/contact";
import { canonical, socialMeta } from "@/lib/seo";

const HOME_TITLE = `${BRAND} Warangal — T-Shirts, Flex Banners, Visiting Cards & Bill Books`;
const HOME_DESCRIPTION = `${BRAND} is a printing press in Girmajipet, Warangal. Order t-shirts, flex banners, caps, photo frames, key-chains, hospital files, visiting cards, bill books, pamphlets, rubber stamps and invitation cards.`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: HOME_TITLE },
      { name: "description", content: HOME_DESCRIPTION },
      ...socialMeta({
        title: HOME_TITLE,
        description: HOME_DESCRIPTION,
        path: "/",
      }),
    ],
    links: [canonical("/")],
  }),
  component: Home,
});

const BENEFITS = [
  `${PRODUCTS.length} print products`,
  "Telugu and English designs",
  "Order on WhatsApp",
  "Emergency work accepted",
];

const STEPS = [
  "Choose a product",
  "Message us on WhatsApp",
  "Confirm and print",
];

const LOCAL = [
  {
    title: "For business",
    text: "Visiting cards, bill books, pamphlets, rubber stamps and flex banners.",
  },
  {
    title: "For hospitals",
    text: "Patient files, case sheets and printed stationery.",
  },
  {
    title: "For families and gifts",
    text: "Invitation cards, photo frames, key-chains, t-shirts and caps.",
  },
];

const TEAM = [
  { img: shivaImg, name: "Ch. Shiva Kumar", role: "Founder" },
  { img: ganeshImg, name: "K. Ganesh", role: "Chief Executive Officer" },
  { img: maheshImg, name: "Mahesh", role: "Co-Partner" },
  { img: nagarajuImg, name: "M. Nagaraju", role: "Co-Partner" },
];

const wrap = "mx-auto max-w-[1300px] px-[18px]";
const pad = "py-[clamp(44px,6vw,80px)]";
const h2 =
  "text-balance text-[clamp(1.8rem,3.8vw,2.9rem)] font-bold leading-[1.12] text-navy";
const ink =
  "absolute aspect-square w-[clamp(130px,15vw,190px)] animate-register rounded-full mix-blend-screen motion-reduce:animate-none";

function Home() {
  // One switch for everything that moves by itself: slides, product strip and 3D row.
  const [playing, setPlaying] = useState(true);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      setPlaying(false);
  }, []);

  return (
    <>
      <div className={`${wrap} space-y-5 pt-[18px]`}>
        <HeroSlider
          playing={playing}
          onTogglePlay={() => setPlaying((p) => !p)}
        />
        <UrgentRequestBar />
      </div>

      <section
        id="designs"
        className="bg-[linear-gradient(var(--background),var(--tint))] pb-8 pt-[clamp(44px,6vw,80px)]"
      >
        <div
          className={`${wrap} flex flex-wrap items-end justify-between gap-x-6 gap-y-3`}
        >
          <div>
            <p className="eyebrow">Design collection</p>
            <h2 className={h2}>
              Flip through <span className="text-ink">our designs</span>
            </h2>
          </div>
          <Link to="/products" className="btn-line">
            View all products
          </Link>
        </div>
        <DesignCarousel playing={playing} />
      </section>

      <div className="bg-navy text-white">
        <ul
          className={`${wrap} grid grid-cols-2 gap-3.5 py-[22px] lg:grid-cols-4`}
        >
          {BENEFITS.map((b) => (
            <li key={b} className="flex items-center gap-2.5 font-semibold">
              <Check className="h-6 w-6 shrink-0 text-gold" strokeWidth={2.6} />{" "}
              {b}
            </li>
          ))}
        </ul>
      </div>

      {/* Products, in the client's order */}
      <section className={`${wrap} ${pad}`}>
        <p className="eyebrow">Our products</p>
        <h2 className={h2}>
          One press for your{" "}
          <span className="text-ink">shop, events and family</span>
        </h2>
        <div className="product-grid mt-6">
          {PRODUCTS.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
          <AskCard />
        </div>
      </section>

      <section id="about" className={`bg-tint ${pad}`}>
        <div
          className={`${wrap} grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-14`}
        >
          <div className="rise relative min-h-[330px] overflow-hidden rounded-[26px] bg-[linear-gradient(140deg,var(--navy-light),var(--navy)_70%)] px-[30px] pb-[150px] pt-[30px] font-display text-[clamp(2.5rem,5vw,4.2rem)] font-bold leading-[1.02] text-white">
            <span
              aria-hidden="true"
              className={`${ink} -bottom-[34px] right-[84px] bg-[#008fc4]`}
            />
            <span
              aria-hidden="true"
              className={`${ink} -bottom-[30px] -right-5 bg-[#c4007a] [animation-delay:-2s]`}
            />
            <span
              aria-hidden="true"
              className={`${ink} bottom-10 right-8 bg-[#a88a00] [animation-delay:-4s]`}
            />
            <span className="relative">
              from
              <br />
              <span className="text-gold">file</span>
              <br />
              to finish.
            </span>
          </div>
          <div>
            <p className="eyebrow">How it works</p>
            <h2 className={h2}>
              Send the idea.{" "}
              <span className="text-ink">Collect the print.</span>
            </h2>
            <p className="mt-3 text-muted-foreground">
              Bring a ready design, or just your text, photos and logo. We agree
              the design and price with you before printing.
            </p>
            <ol className="mt-6 grid grid-cols-3 gap-3.5 border-t border-navy/20 pt-5">
              {STEPS.map((s, i) => (
                <li key={s} className="font-medium text-navy">
                  <span
                    aria-hidden="true"
                    className="block font-display text-3xl font-bold text-ink"
                  >
                    {i + 1}
                  </span>
                  {s}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className={`${wrap} ${pad}`}>
        <p className="eyebrow">Girmajipet, Warangal</p>
        <h2 className={h2}>
          Your local press for{" "}
          <span className="text-ink">business and celebrations</span>
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-3.5 md:grid-cols-3">
          {LOCAL.map((l) => (
            <div key={l.title} className="rise rounded-2xl border bg-white p-5">
              <h3 className="text-xl font-bold text-navy">{l.title}</h3>
              <p className="mt-1.5 text-muted-foreground">{l.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={`${wrap} pb-[clamp(44px,6vw,80px)]`}>
        <p className="eyebrow">Our team</p>
        <h2 className={h2}>The people behind {BRAND}</h2>
        <ul className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM.map((m) => (
            <li key={m.name} className="flex items-center gap-3.5">
              <img
                src={m.img}
                alt=""
                loading="lazy"
                width={72}
                height={72}
                className="h-[72px] w-[72px] shrink-0 rounded-full border-[3px] border-teal object-cover object-top"
              />
              <div>
                <div className="font-display text-lg font-semibold leading-tight text-navy">
                  {m.name}
                </div>
                <div className="text-sm text-muted-foreground">{m.role}</div>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <div className={wrap}>
        <div className="rise rounded-[26px] bg-[radial-gradient(circle_at_85%_0,#0d7c8b,transparent_50%),linear-gradient(120deg,var(--navy),var(--navy-light))] px-5 py-[clamp(36px,6vw,70px)] text-center text-white">
          <h2 className="text-balance text-[clamp(1.8rem,3.8vw,2.9rem)] font-bold leading-[1.12]">
            What can we print for you?
          </h2>
          <p className="mt-3 text-white/80">
            Tell us the product, quantity and date you need it.
          </p>
          <a
            href={QUOTE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold mt-5"
          >
            Message us on WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}
