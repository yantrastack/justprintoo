import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { useCart, cart } from "@/lib/cart-store";
import { formatINR } from "@/lib/products";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CheckCircle2, Truck, MessageCircle, Package } from "lucide-react";
import { BRAND, whatsappUrl } from "@/lib/contact";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout — Justprinto.com" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: CheckoutPage,
});

const steps = ["Shipping", "Method", "WhatsApp", "Done"] as const;

function CheckoutPage() {
  const { items, total } = useCart();
  const [step, setStep] = useState(0);
  const [address, setAddress] = useState({ name: "", line1: "", city: "", pincode: "", phone: "" });
  const [shippingMethod, setShippingMethod] = useState("standard");
  const [orderId, setOrderId] = useState<string>();
  const [orderUrl, setOrderUrl] = useState("");
  const nav = useNavigate();

  const shipping = shippingMethod === "express" ? 149 : total > 1000 ? 0 : 60;
  const gst = Math.round(total * 0.18);
  const grand = total + shipping + gst;

  const placeOrder = () => {
    const id = "PRN-" + Math.floor(10000 + Math.random() * 89999);
    const url = whatsappUrl(
      [
        `Hi ${BRAND}, I want to place order ${id}.`,
        "",
        ...items.map(
          (it) => `- ${it.name}: ${it.unitLabel}, ${it.options.turnaroundId} (${formatINR(it.price)})${it.fileName ? ` | artwork: ${it.fileName}` : ""}`,
        ),
        "",
        `Delivery: ${shippingMethod}, ${shipping === 0 ? "free" : formatINR(shipping)}`,
        `GST: ${formatINR(gst)}`,
        `Total: ${formatINR(grand)}`,
        "",
        `${address.name}, ${address.phone}`,
        `${address.line1}, ${address.city} ${address.pincode}`,
      ].join("\n"),
    );
    window.open(url, "_blank", "noopener");
    setOrderUrl(url);
    cart.clear();
    setOrderId(id);
    setStep(3);
  };

  if (items.length === 0 && !orderId) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <h1 className="font-display text-2xl font-semibold text-navy">Your cart is empty</h1>
        <Button asChild className="mt-4 rounded-full"><Link to="/products">Browse products</Link></Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <h1 className="font-display text-3xl font-semibold text-navy sm:text-4xl">Checkout</h1>

      {/* Stepper */}
      <ol className="mt-6 grid grid-cols-4 gap-2">
        {steps.map((s, i) => (
          <li key={s} className={cn(
            "flex min-w-0 items-center justify-center gap-2 rounded-full border px-1 py-2 text-xs sm:justify-start sm:px-3 sm:text-sm",
            i === step ? "border-teal bg-teal/10 text-ink" :
            i < step ? "border-navy/20 bg-navy/5 text-navy" :
            "border-border text-muted-foreground",
          )}>
            <span className={cn(
              "grid h-6 w-6 shrink-0 place-items-center rounded-full text-[11px] font-semibold",
              i < step ? "bg-navy text-navy-foreground" :
              i === step ? "bg-teal text-teal-foreground" :
              "bg-muted text-muted-foreground",
            )}>{i < step ? "✓" : i + 1}</span>
            <span className="sr-only truncate sm:not-sr-only">{s}</span>
          </li>
        ))}
      </ol>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="rounded-3xl border bg-card p-5 sm:p-7">
          {step === 0 && (
            <div>
              <div className="font-display text-xl font-semibold text-navy">Shipping address</div>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field label="Full name"><Input autoComplete="name" value={address.name} onChange={(e) => setAddress({ ...address, name: e.target.value })} /></Field>
                <Field label="Phone"><Input type="tel" autoComplete="tel" value={address.phone} onChange={(e) => setAddress({ ...address, phone: e.target.value })} /></Field>
                <Field label="Address" className="sm:col-span-2"><Input autoComplete="street-address" value={address.line1} onChange={(e) => setAddress({ ...address, line1: e.target.value })} /></Field>
                <Field label="City"><Input value={address.city} onChange={(e) => setAddress({ ...address, city: e.target.value })} /></Field>
                <Field label="Pincode"><Input inputMode="numeric" autoComplete="postal-code" value={address.pincode} onChange={(e) => setAddress({ ...address, pincode: e.target.value })} /></Field>
              </div>
              <Button className="mt-6 rounded-full bg-navy text-navy-foreground hover:bg-navy/90" onClick={() => setStep(1)} disabled={!address.name || !address.phone || !address.line1 || !address.pincode}>
                Continue
              </Button>
            </div>
          )}

          {step === 1 && (
            <div>
              <div className="font-display text-xl font-semibold text-navy">Shipping method</div>
              <div className="mt-5 grid gap-3">
                {[
                  { id: "standard", label: "Standard Delivery", days: "5-7 business days", price: total > 1000 ? "Free" : "₹60", icon: Package },
                  { id: "express", label: "Express Courier", days: "2-3 business days", price: "₹149", icon: Truck },
                ].map((m) => (
                  <label key={m.id} className={cn(
                    "flex cursor-pointer items-center gap-4 rounded-2xl border p-4 transition",
                    shippingMethod === m.id ? "border-teal bg-teal/5 shadow-teal" : "hover:border-teal/40",
                  )}>
                    <input type="radio" name="ship" className="sr-only" checked={shippingMethod === m.id} onChange={() => setShippingMethod(m.id)} />
                    <div className="grid h-10 w-10 place-items-center rounded-xl bg-secondary text-navy"><m.icon className="h-5 w-5" /></div>
                    <div className="min-w-0 flex-1">
                      <div className="font-medium text-navy">{m.label}</div>
                      <div className="text-xs text-muted-foreground">{m.days}</div>
                    </div>
                    <div className="font-display text-lg font-semibold text-navy">{m.price}</div>
                  </label>
                ))}
              </div>
              <div className="mt-6 flex gap-2">
                <Button variant="outline" className="rounded-full" onClick={() => setStep(0)}>Back</Button>
                <Button className="rounded-full bg-navy text-navy-foreground hover:bg-navy/90" onClick={() => setStep(2)}>Continue</Button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <div className="font-display text-xl font-semibold text-navy">Confirm on WhatsApp</div>
              <p className="mt-2 text-sm text-muted-foreground">
                No online payment is taken here. We open WhatsApp with your order details; send the message and our
                team will confirm the price, artwork and payment with you.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                <Button variant="outline" className="h-11 rounded-full" onClick={() => setStep(1)}>Back</Button>
                <Button className="h-11 rounded-full bg-gold font-bold text-navy hover:bg-gold/85" onClick={placeOrder}>
                  <MessageCircle className="mr-1 h-4 w-4" /> Confirm order on WhatsApp
                </Button>
              </div>
            </div>
          )}

          {step === 3 && orderId && (
            <div className="py-8 text-center">
              <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-teal text-teal-foreground shadow-teal">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h2 className="mt-5 font-display text-3xl font-semibold text-navy">Send your message to finish</h2>
              <p className="mt-2 text-muted-foreground">Your order reaches us only when you send the WhatsApp message. Attach your artwork files there too.</p>
              <div className="mx-auto mt-6 inline-flex items-center gap-2 rounded-full bg-secondary px-5 py-2 text-sm font-medium text-navy">
                Order ID <span className="font-display text-base text-ink">{orderId}</span>
              </div>
              <div className="mt-6 flex flex-wrap justify-center gap-2">
                <Button asChild className="rounded-full bg-gold font-bold text-navy hover:bg-gold/85">
                  <a href={orderUrl} target="_blank" rel="noopener noreferrer">Open WhatsApp again</a>
                </Button>
                <Button variant="outline" className="rounded-full" onClick={() => nav({ to: "/products" })}>Continue shopping</Button>
              </div>
            </div>
          )}
        </div>

        {/* The cart is already cleared once the order is done */}
        <aside hidden={step === 3}>
          <div className="rounded-2xl border bg-card p-5">
            <div className="font-display text-lg font-semibold text-navy">Summary</div>
            <div className="mt-4 space-y-3">
              {items.slice(0, 4).map((it) => (
                <div key={it.id} className="flex items-center gap-3 text-sm">
                  <div className="grid h-10 w-10 place-items-center rounded-lg bg-secondary text-xl">{it.emoji}</div>
                  <div className="min-w-0 flex-1">
                    <div className="truncate font-medium text-navy">{it.name}</div>
                    <div className="truncate text-xs text-muted-foreground">{it.options.quantity} units</div>
                  </div>
                  <div className="text-sm font-medium">{formatINR(it.price)}</div>
                </div>
              ))}
            </div>
            <div className="mt-4 space-y-1.5 border-t pt-4 text-sm">
              <SumRow k="Subtotal" v={formatINR(total)} />
              <SumRow k="Shipping" v={shipping === 0 ? "Free" : formatINR(shipping)} />
              <SumRow k="GST (18%)" v={formatINR(gst)} />
              <div className="mt-3 flex items-baseline justify-between border-t pt-3">
                <span className="font-medium">Total</span>
                <span className="font-display text-xl font-semibold text-ink">{formatINR(grand)}</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Field({ label, children, className }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <Label className="text-xs uppercase tracking-wider text-muted-foreground">{label}</Label>
      <div className="mt-1.5">{children}</div>
    </div>
  );
}

function SumRow({ k, v }: { k: string; v: string }) {
  return <div className="flex justify-between"><span className="text-muted-foreground">{k}</span><span className="font-medium">{v}</span></div>;
}
