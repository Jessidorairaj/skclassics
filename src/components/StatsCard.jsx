import { motion } from 'framer-motion';

export default function StatsCard({ value, label }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="rounded-[2rem] border border-cardBorder bg-card/95 p-8 text-center shadow-[0_0_30px_rgba(255,59,59,0.1)]"
    >
      <p className="text-5xl font-syne font-bold text-primary mb-3">{value}</p>
      <p className="text-sm uppercase tracking-[0.3em] text-textMuted">{label}</p>
    </motion.div>
  );
}
