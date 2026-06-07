import { Link } from "@/i18n/navigation";
import { compareTitle, type CompareRecord } from "@/lib/data";
import type { Locale } from "@/i18n/routing";

export function CompareCard({
  compare,
  locale,
  readMore,
}: {
  compare: CompareRecord;
  locale: Locale;
  readMore: string;
}) {
  return (
    <Link
      href={`/compare/${compare.slug}`}
      className="group block rounded-xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:border-indigo-300 hover:shadow-md"
    >
      <h3 className="text-lg font-semibold text-indigo-950 group-hover:text-indigo-700">
        {compareTitle(compare, locale)}
      </h3>
      <p className="mt-2 text-sm text-zinc-500">{compare.persona}</p>
      <span className="mt-4 inline-block text-sm font-medium text-indigo-700">
        {readMore} →
      </span>
    </Link>
  );
}
