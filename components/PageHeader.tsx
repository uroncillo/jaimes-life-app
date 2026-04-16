type PageHeaderProps = {
  title: string;
  description: string;
  onClear: () => void;
};

export default function PageHeader({
  title,
  description,
  onClear,
}: PageHeaderProps) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl">
          {title}
        </h1>
        <p className="max-w-2xl text-sm leading-6 text-zinc-600 md:text-base">
          {description}
        </p>
      </div>

      <button
        onClick={onClear}
        className="rounded-xl border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-800 transition hover:bg-zinc-100 active:scale-[0.98]"
      >
        Clear Page
      </button>
    </div>
  );
}