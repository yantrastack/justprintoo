import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Twitter } from "lucide-react";
import logoGold from "@/assets/brand/logo-gold.webp";
import {
  BRAND,
  EMAIL,
  PHONE_DISPLAY,
  SOCIALS,
  STREET,
  TEL_URL,
} from "@/lib/contact";
import { PRODUCTS } from "@/lib/products";

const MAP_URL =
  "https://www.google.com/maps/search/?api=1&query=Radhika+Theatre+Girmajipet+Warangal";

const link = "block py-1.5 [overflow-wrap:anywhere] hover:text-gold";

const SOCIAL_ICONS = { Instagram, Facebook, Twitter };
const socialIcon =
  "grid h-11 w-11 place-items-center rounded-full border border-white/25";

export function AppFooter() {
  return (
    <footer
      id="contact"
      className="mt-12 border-t-[3px] border-gold bg-[linear-gradient(160deg,var(--navy-light),var(--navy)_60%)] text-white lg:mt-20"
    >
      <div className="mx-auto max-w-[1300px] px-[18px]">
        <div className="grid grid-cols-1 gap-8 pb-8 pt-12 sm:grid-cols-2 lg:grid-cols-[1.1fr_1.4fr_1.2fr_1fr]">
          <div>
            <img
              src={logoGold}
              alt={BRAND}
              width={600}
              height={266}
              loading="lazy"
              className="h-auto w-[230px]"
            />
            <div className="mt-5 flex gap-3">
              {SOCIALS.map(({ name, url }) => {
                const Icon = SOCIAL_ICONS[name];
                return url ? (
                  <a
                    key={name}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={name}
                    className={`${socialIcon} hover:border-gold hover:text-gold`}
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                ) : (
                  <span
                    key={name}
                    role="img"
                    aria-label={name}
                    className={socialIcon}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                );
              })}
            </div>
          </div>

          <div>
            <h3 className="mb-2 text-lg font-semibold text-gold">Products</h3>
            <div className="columns-2 text-[15px]">
              {PRODUCTS.map((p) => (
                <Link
                  key={p.slug}
                  to="/products/$slug"
                  params={{ slug: p.slug }}
                  className={`${link} break-inside-avoid`}
                >
                  {p.name}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-2 text-lg font-semibold text-gold">Contact us</h3>
            <a href={TEL_URL} className={link}>
              {PHONE_DISPLAY}
            </a>
            <a href={`mailto:${EMAIL}`} className={link}>
              {EMAIL}
            </a>
            <a
              href={MAP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={link}
            >
              {STREET}, Warangal
            </a>
          </div>

          <div className="self-start rounded-2xl border border-white/20 bg-white/5 p-5">
            <div className="font-display text-2xl font-semibold leading-tight">
              Need it urgently?
            </div>
            <p className="mt-3">
              Use the emergency box and we will reply on WhatsApp.
            </p>
            <Link to="/" hash="urgent" className={`${link} underline`}>
              Go to emergency work
            </Link>
          </div>
        </div>
        {/* Bottom space keeps the floating WhatsApp button off the text */}
        <div className="border-t border-white/15 pb-24 pt-4 text-sm text-white/70">
          © {new Date().getFullYear()} {BRAND}, Warangal
        </div>
      </div>
    </footer>
  );
}
