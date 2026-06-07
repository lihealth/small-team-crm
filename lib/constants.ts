import { getSiteConfig } from "@/lib/site-config";

const site = getSiteConfig();

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
export const CONTACT_EMAIL =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hello@smallteamcrm.com";
export const SITE_DOMAIN = site.brand.domain;
