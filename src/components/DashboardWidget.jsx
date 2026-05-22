export default function DashboardWidget({ title, value, accent, children }) {
  return (
    <div className="rounded-[2rem] border border-cardBorder bg-card/95 p-6 shadow-[0_0_30px_rgba(255,59,59,0.1)]">
      <div className="flex items-center justify-between gap-4 mb-6">
        <div>
          <p className="text-sm uppercase tracking-[0.28em] text-textMuted">{title}</p>
          <p className="text-3xl font-bold text-white mt-3">{value}</p>
        </div>
        <div className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] ${accent || 'bg-primary text-white'}`}>
          {accent ? accent : 'Live'}
        </div>
      </div>
      <div className="text-textMuted text-sm space-y-3">
        {children}
      </div>
    </div>
  );
}
