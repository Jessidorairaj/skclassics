import { motion } from 'framer-motion';
import { Clock3, Sparkles } from 'lucide-react';

export default function WorkshopCard({ title, tag, date, seatsLeft, live, image, countdown }) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="group relative overflow-hidden rounded-[2rem] border border-cardBorder bg-card/95 shadow-[0_0_40px_rgba(255,59,59,0.12)] transition-transform duration-300 hover:border-primary/50"
    >
      <div className="relative h-72 overflow-hidden">
        <img src={image} alt={title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
        <div className="absolute top-4 left-4 rounded-full bg-background/80 px-3 py-1 text-[11px] uppercase tracking-[0.3em] text-primary border border-primary/20 backdrop-blur-sm">
          {tag}
        </div>
        {live && (
          <span className="absolute top-4 right-4 rounded-full bg-red-500/90 px-3 py-1 text-[11px] uppercase tracking-[0.3em] font-bold text-white shadow-[0_0_20px_rgba(255,59,59,0.3)]">
            LIVE
          </span>
        )}
      </div>

      <div className="flex flex-col gap-4 p-6">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-textMuted mb-2">Upcoming workshop</p>
          <h3 className="text-2xl font-bold text-white">{title}</h3>
          <p className="text-textMuted mt-2 text-sm">{date}</p>
        </div>

        <div className="grid grid-cols-2 gap-3 text-sm text-textMuted">
          <div className="flex items-center gap-2 rounded-3xl bg-background/70 border border-cardBorder px-3 py-3">
            <Clock3 className="w-4 h-4 text-primary" /> {countdown}
          </div>
          <div className="flex items-center gap-2 rounded-3xl bg-background/70 border border-cardBorder px-3 py-3">
            <Sparkles className="w-4 h-4 text-primary" /> {seatsLeft} seats left
          </div>
        </div>

        <button className="rounded-full bg-primary px-6 py-3 text-sm font-bold uppercase tracking-[0.24em] text-white shadow-[0_0_25px_rgba(255,59,59,0.35)] hover:shadow-[0_0_35px_rgba(255,59,59,0.55)] transition-all duration-300">
          Register Now
        </button>
      </div>
    </motion.div>
  );
}
