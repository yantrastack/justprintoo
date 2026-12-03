import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { z } from "zod";
import { PRODUCTS, CATEGORIES, type Category } from "@/lib/products";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { AskCard, ProductCard } from "@/components/product-card";
import { BRAND } from "@/lib/contact";
import { cn } from "@/lib/utils";
import { canonical, socialMeta } from "@/lib/seo";

const searchSchema = z.object({
  cat: z.enum(["corporate", "apparel", "life-events"]).optional(),
});

const PRODUCTS_TITLE = `All Printing Services & Products — ${BRAND} Warangal`;
const PRODUCTS_DESCRIPTION =
  "T-shirts, flex banners, caps, photo frames, key-chains, hospital files, visiting cards, bill books, pamphlets, rubber stamps and invitation cards, printed in Warangal.";

export const Route = createFileRoute("/products/")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: PRODUCTS_TITLE },
      { name: "description", content: PRODUCTS_DESCRIPTION },
      ...socialMeta({ title: PRODUCTS_TITLE, description: PRODUCTS_DESCRIPTION, path: "/products" }),
    ],
    links: [canonical("/products")],
  }),
  component: ProductsPage,
});

function ProductsPage() {
  const { cat } = Route.useSearch();
  const nav = Route.useNavigate();
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    return PRODUCTS.filter((p) => (cat ? p.category === cat : true))
      .filter((p) => (q ? (p.name + p.tagline).toLowerCase().includes(q.toLowerCase()) : true));
  }, [cat, q]);

  const setCat = (c?: Category) => nav({ search: c ? { cat: c } : {} });

  return (
    <div className="mx-auto max-w-[1300px] px-[18px] py-8">
      <div className="grid grid-cols-1 gap-4 sm:flex sm:flex-wrap sm:items-end sm:justify-between">
        <div className="min-w-0">
          <p className="eyebrow">Catalog</p>
          <h1 className="mt-1 font-display text-3xl font-semibold text-navy sm:text-4xl">All our printing products</h1>
          <p className="mt-1 text-sm text-muted-foreground">Pick a product to see designs and prices, or ask for a quote on WhatsApp.</p>
        </div>
        <div className="relative w-full max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Filter products" aria-label="Filter products" className="h-11 rounded-full bg-white pl-10" />
        </div>
      </div>

      {/* Category tabs */}
      <div className="mt-6 flex flex-wrap gap-2">
        <TabButton active={!cat} onClick={() => setCat(undefined)}>All</TabButton>
        {CATEGORIES.map((c) => (
          <TabButton key={c.id} active={cat === c.id} onClick={() => setCat(c.id)}>
            {c.label}
          </TabButton>
        ))}
      </div>

      {/* Grid */}
      <div className="product-grid mt-6">
        {filtered.map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full rounded-2xl border border-dashed p-10 text-center text-muted-foreground">
            No products match your filters.
          </div>
        )}
        <AskCard />
      </div>
    </div>
  );
}

function TabButton({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "min-h-11 rounded-full px-4 py-2 text-sm font-medium transition",
        active
          ? "bg-navy text-navy-foreground shadow-elegant"
          : "bg-secondary text-secondary-foreground hover:bg-secondary/70",
      )}
    >
      {children}
    </button>
  );
}
