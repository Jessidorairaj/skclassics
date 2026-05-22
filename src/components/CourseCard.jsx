import { motion } from 'framer-motion';
import { CircleDot, Clock3 } from 'lucide-react';

export default function CourseCard({ title, instructor, lessons, progress, badge }) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      className="group relative flex flex-col gap-5 rounded-[2rem] border border-cardBorder bg-card/95 p-6 shadow-[0_0_40px_rgba(255,59,59,0.1)] transition-transform duration-300 hover:border-primary/50"
    >
      <div className="flex items-center justify-between gap-4">
        <div>
          <h3 className="text-2xl font-bold text-white">{title}</h3>
          <p className="text-sm text-textMuted mt-2">Instructor: {instructor}</p>
        </div>
        {badge && <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-primary">{badge}</span>}
      </div>

      <div className="grid grid-cols-2 gap-3 text-sm text-textMuted">
        <span className="flex items-center gap-2 rounded-3xl bg-background/70 border border-cardBorder px-3 py-3">
          <CircleDot className="w-4 h-4 text-primary" /> {lessons} lessons
        </span>
        <span className="flex items-center gap-2 rounded-3xl bg-background/70 border border-cardBorder px-3 py-3">
          <Clock3 className="w-4 h-4 text-primary" /> {progress}% complete
        </span>
      </div>

      <div className="h-2 w-full overflow-hidden rounded-full bg-background/30 border border-cardBorder">
        <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${progress}%` }} />
      </div>

      <button className="mt-auto rounded-full bg-primary px-6 py-3 text-sm font-bold uppercase tracking-[0.24em] text-white shadow-[0_0_25px_rgba(255,59,59,0.35)] hover:shadow-[0_0_35px_rgba(255,59,59,0.55)] transition-all duration-300">
        Continue Learning
      </button>
    </motion.div>
  );
}
