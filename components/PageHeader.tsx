export function PageHeader({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <header className="mb-10">
      <h1 className="text-3xl font-bold tracking-tight text-indigo-950">{title}</h1>
      {description ? (
        <p className="mt-3 max-w-3xl text-zinc-600 leading-relaxed">{description}</p>
      ) : null}
    </header>
  );
}
