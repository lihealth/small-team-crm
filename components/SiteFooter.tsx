import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { CONTACT_EMAIL } from "@/lib/constants";

const LEGAL = [
  { href: "/about", key: "about" },
  { href: "/contact", key: "contact" },
  { href: "/affiliate-disclosure", key: "affiliate" },
  { href: "/privacy", key: "privacy" },
  { href: "/terms", key: "terms" },
] as const;

export async function SiteFooter() {
  const t = await getTranslations("Footer");
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-200 bg-zinc-50">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <p className="text-sm text-zinc-600">{t("disclaimer")}</p>
        <nav className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm">
          {LEGAL.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-medium text-indigo-800 hover:underline"
            >
              {t(item.key)}
            </Link>
          ))}
        </nav>
        <p className="mt-6 text-xs text-zinc-400">
          © {year} · {CONTACT_EMAIL} · {t("copyright")}
        </p>
      </div>
    </footer>
  );
}
