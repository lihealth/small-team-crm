import { Link } from "@/i18n/navigation";
import { formatPrice, type Product } from "@/lib/data";

export function ProductCard({
  product,
  freeLabel,
  fromLabel,
}: {
  product: Product;
  freeLabel: string;
  fromLabel: string;
}) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex flex-col rounded-xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:border-indigo-300 hover:shadow-md"
    >
      <h3 className="text-lg font-semibold text-indigo-950 group-hover:text-indigo-700">
        {product.name}
      </h3>
      <p className="mt-2 text-sm font-medium text-indigo-700">{formatPrice(product)}</p>
      <p className="mt-1 text-xs text-zinc-500">
        {product.pricing.freeTier ? freeLabel : fromLabel}
      </p>
      <ul className="mt-3 flex flex-1 flex-col gap-1 text-sm text-zinc-600">
        {product.bestFor.slice(0, 2).map((tag) => (
          <li key={tag}>· {tag}</li>
        ))}
      </ul>
    </Link>
  );
}
