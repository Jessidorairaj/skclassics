/** Styled UI preview blocks for floating hero cards */
export function MockRestaurant() {
  return (
    <div className="h-[140px] w-[220px] bg-[#111] p-3">
      <div className="mb-2 text-[8px] font-bold tracking-widest text-white/80">RESTAURANT BEIOK</div>
      <div className="h-16 rounded bg-gradient-to-r from-[#2a1515] to-[#111]" />
      <div className="mt-2 flex gap-1">
        <div className="h-2 w-8 rounded bg-[#E3342F]/60" />
        <div className="h-2 w-12 rounded bg-white/10" />
      </div>
    </div>
  );
}

export function MockSaas() {
  return (
    <div className="h-[130px] w-[200px] bg-[#0f172a] p-3">
      <div className="mb-2 h-3 w-16 rounded bg-white/20" />
      <div className="rounded-lg bg-[#E3342F] p-2 text-[7px] font-bold text-white">7-day trial</div>
      <div className="mt-2 grid grid-cols-3 gap-1">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-8 rounded bg-white/5" />
        ))}
      </div>
    </div>
  );
}

export function MockHealthcare() {
  return (
    <div className="h-[130px] w-[210px] bg-white p-3">
      <div className="text-[8px] font-bold text-[#0f766e]">MedCare Platform</div>
      <div className="mt-2 h-14 rounded border border-gray-200 bg-[#f8fafc]" />
      <div className="mt-2 flex gap-1">
        <div className="h-2 flex-1 rounded bg-teal-200" />
        <div className="h-2 flex-1 rounded bg-gray-200" />
      </div>
    </div>
  );
}

export function MockTravel() {
  return (
    <div className="h-[130px] w-[200px] bg-[#f8fafc] p-3">
      <div className="text-[8px] font-bold text-[#0369a1]">Travel Booking</div>
      <div className="mt-2 h-12 rounded-lg bg-gradient-to-br from-sky-200 to-blue-300" />
      <div className="mt-2 h-6 rounded bg-white shadow-sm" />
    </div>
  );
}

export function MockAI({ variant }) {
  const colors = {
    brain: 'from-blue-900 to-[#1a0a0a]',
    face: 'from-[#1a1028] to-[#0f172a]',
    vision: 'from-[#0f172a] to-black',
    robot: 'from-[#1e1030] to-[#0a0a12]',
  };
  return (
    <div className={`h-[130px] w-[200px] bg-gradient-to-br ${colors[variant]} p-3`}>
      <div className="h-full rounded-lg border border-[#E3342F]/20 bg-black/30" />
    </div>
  );
}

export function MockPortfolio({ type }) {
  const themes = {
    developer: 'bg-[#0f172a] text-white',
    designer: 'bg-white text-black',
    freelancer: 'bg-[#f8fafc] text-black',
    photographer: 'bg-black text-white',
  };
  return (
    <div className={`h-[120px] w-[180px] p-2 ${themes[type]}`}>
      <div className="mb-2 flex items-center gap-2">
        <div className="h-6 w-6 rounded-full bg-[#E3342F]/30" />
        <div className="h-2 w-16 rounded bg-current/20" />
      </div>
      <div className="grid grid-cols-2 gap-1">
        <div className="h-8 rounded bg-current/10" />
        <div className="h-8 rounded bg-current/10" />
        <div className="col-span-2 h-10 rounded bg-current/10" />
      </div>
    </div>
  );
}
