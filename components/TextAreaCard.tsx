type TextAreaCardProps = {
  title: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
};

export default function TextAreaCard({
  title,
  value,
  onChange,
  placeholder,
}: TextAreaCardProps) {
  return (
    <div className="group rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-lg font-semibold tracking-tight text-zinc-900">
          {title}
        </h2>

        <span className="text-xs text-zinc-400">
          {value.length} chars
        </span>
      </div>

      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="min-h-[140px] w-full resize-none rounded-xl border border-zinc-200 bg-zinc-50 p-3 text-sm leading-6 text-zinc-800 outline-none transition focus:border-zinc-400 focus:bg-white"
      />

      <div className="mt-2 flex justify-end">
        <span className="text-xs text-zinc-400 opacity-0 transition group-focus-within:opacity-100">
          Writing...
        </span>
      </div>
    </div>
  );
}