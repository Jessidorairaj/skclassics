export default function GlassInput({ label, type = 'text', placeholder, value, onChange }) {
  return (
    <label className="flex flex-col gap-3 text-sm text-textMuted">
      <span className="text-white font-semibold">{label}</span>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="rounded-[1.5rem] border border-cardBorder bg-background/60 px-5 py-4 text-white outline-none transition-all duration-300 focus:border-primary/50 focus:ring-2 focus:ring-primary/10"
      />
    </label>
  );
}
