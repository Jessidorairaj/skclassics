export default function CategoryPills({ categories, active, onSelect }) {
  return (
    <div className="flex flex-wrap gap-3">
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          onClick={() => onSelect(category)}
          className={`rounded-full px-5 py-2 text-sm font-semibold transition-all duration-300 border border-cardBorder ${active === category ? 'bg-primary text-white shadow-[0_0_25px_rgba(255,59,59,0.25)]' : 'bg-background/70 text-textMuted hover:bg-background/90 hover:text-white'}`}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
