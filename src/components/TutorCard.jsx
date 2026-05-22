import { motion } from 'framer-motion';
import { Star, Clock, CalendarDays } from 'lucide-react';

export default function TutorCard({ name, role, category, rating, price, availability, image }) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      className="group relative flex flex-col gap-6 rounded-[2rem] border border-cardBorder bg-card/95 p-6 shadow-[0_0_40px_rgba(255,59,59,0.12)] transition-transform duration-300 hover:border-primary/50"
    >
      <div className="relative overflow-hidden rounded-[1.75rem] border border-cardBorder bg-[#081122]">
        <img src={image} alt={name} className="h-56 w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
        <span className="absolute top-4 left-4 rounded-full bg-background/80 px-3 py-1 text-[11px] uppercase tracking-[0.3em] text-primary backdrop-blur-sm border border-primary/20">
          {category}
        </span>
      </div>

      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-textMuted mb-2">Mentor</p>
          <h3 className="text-2xl font-bold text-white">{name}</h3>
          <p className="text-sm text-textMuted mt-2">{role}</p>
        </div>
        <div className="flex items-center gap-2 text-primary text-sm font-semibold">
          <Star className="w-4 h-4" /> {rating}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 text-sm text-textMuted">
        <div className="rounded-3xl bg-background/60 border border-cardBorder p-4">
          <p className="text-[11px] uppercase tracking-[0.3em] mb-1">Availability</p>
          <p className="text-white font-semibold">{availability}</p>
        </div>
        <div className="rounded-3xl bg-background/60 border border-cardBorder p-4">
          <p className="text-[11px] uppercase tracking-[0.3em] mb-1">Session</p>
          <p className="text-white font-semibold">${price}</p>
        </div>
      </div>

      <button className="mt-auto rounded-full bg-primary px-6 py-3 text-sm font-bold uppercase tracking-[0.24em] text-white shadow-[0_0_25px_rgba(255,59,59,0.35)] hover:shadow-[0_0_35px_rgba(255,59,59,0.55)] transition-all duration-300">
        Book Session
      </button>

      <div className="grid grid-cols-2 gap-3 text-xs text-textMuted">
        <span className="flex items-center gap-2 rounded-3xl bg-background/70 border border-cardBorder px-3 py-2">
          <CalendarDays className="w-4 h-4 text-primary" /> Live slot
        </span>
        <span className="flex items-center gap-2 rounded-3xl bg-background/70 border border-cardBorder px-3 py-2">
          <Clock className="w-4 h-4 text-primary" /> 24h reply
        </span>
      </div>
    </motion.div>
  );
}
