import { motion } from 'framer-motion';

const stats = [
  { label: 'Projects', value: '50+' },
  { label: 'AI Solutions', value: '30+' },
  { label: 'Happy Clients', value: '100+' },
  { label: 'Years Experience', value: '5+' },
];

export default function StatsSection() {
  return (
    <section className="w-full py-16 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.6 }}
            className="flex flex-col items-center justify-center p-8 bg-card rounded-3xl border border-cardBorder shadow-[0_0_20px_rgba(255,59,59,0.05)] hover:border-primary/30 smooth-transition"
          >
            <h3 className="text-4xl md:text-5xl font-syne font-bold text-primary text-glow mb-2">
              {stat.value}
            </h3>
            <p className="text-textMuted font-medium tracking-wide uppercase text-xs md:text-sm text-center">
              {stat.label}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
