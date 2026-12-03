// Single source for the brand name and contact details shown across the site.
export const BRAND = "Justprinto.com";
export const PHONE = "9705125016";
export const PHONE_DISPLAY = "+91 97051 25016";
export const TEL_URL = `tel:+91${PHONE}`;
export const EMAIL = "justprintowgl@gmail.com";
export const STREET = "Markandeya Street, Near Radhika Theatre, Girmajipet";

// Profiles without a url show in the footer as plain icons until one is added.
export const SOCIALS = [
  { name: "Instagram", url: "https://www.instagram.com/justprinto.com1" },
  { name: "Facebook", url: "" },
  { name: "Twitter", url: "" },
] as const;

export function whatsappUrl(message: string) {
  return `https://wa.me/91${PHONE}?text=${encodeURIComponent(message)}`;
}
