import { useState } from "react";
import { MapPin, Search, Send } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { BRAND, whatsappUrl } from "@/lib/contact";

export function UrgentRequestBar() {
  const [req, setReq] = useState("");
  const [loc, setLoc] = useState("Warangal");

  function send(e: React.FormEvent) {
    e.preventDefault();
    if (!req.trim()) {
      toast.error("Type what you need — e.g. 'Need visiting cards today'");
      return;
    }
    // Opened directly in the tap handler: mobile browsers block delayed pop-ups.
    window.open(
      whatsappUrl(
        `EMERGENCY WORK — ${BRAND}\n\nRequirement: ${req.trim()}\nLocation: ${loc.trim() || "Warangal"}`,
      ),
      "_blank",
      "noopener",
    );
  }

  const field =
    "h-[62px] rounded-[14px] border-[5px] border-white bg-black pl-11 text-base font-semibold text-white placeholder:text-white/70 focus-visible:border-gold focus-visible:ring-gold md:text-base";

  return (
    <form
      id="urgent"
      onSubmit={send}
      className="rounded-[26px] bg-black p-5 text-white lg:p-7"
    >
      <h2 className="text-xl font-bold uppercase leading-tight sm:text-3xl">
        <span
          aria-hidden="true"
          className="animate-blink text-red-500 motion-reduce:animate-none"
        >
          *{" "}
        </span>
        Emergency work – Urgent dispatch
      </h2>
      <div className="mt-4 grid grid-cols-1 gap-3 lg:grid-cols-[minmax(0,1.8fr)_minmax(0,1fr)_auto]">
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2" />
          <Input
            value={req}
            onChange={(e) => setReq(e.target.value)}
            maxLength={140}
            placeholder="What do you need?"
            aria-label="What do you need printed urgently?"
            className={field}
          />
        </div>
        <div className="relative">
          <MapPin className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2" />
          <Input
            value={loc}
            onChange={(e) => setLoc(e.target.value)}
            maxLength={60}
            placeholder="Warangal"
            aria-label="Your location"
            className={field}
          />
        </div>
        <Button
          type="submit"
          className="h-[62px] rounded-[14px] bg-white px-6 text-base font-bold text-black hover:bg-white/85"
        >
          <Send className="mr-1.5 h-5 w-5" /> Send on WhatsApp
        </Button>
      </div>
    </form>
  );
}
