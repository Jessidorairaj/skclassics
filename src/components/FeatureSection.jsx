import { motion } from 'framer-motion';

const features = [
  { id: '01', title: 'Custom Designs', desc: 'Crafted uniquely for your brand.' },
  { id: '02', title: 'Mobile First', desc: 'Perfectly responsive on all devices.' },
  { id: '03', title: 'Fast & Optimized', desc: 'High performance at the core.' },
  { id: '04', title: 'Ongoing Support', desc: 'We are here when you need us.' },
];

export default function FeatureSection() {
  return (
    <section className="w-full py-16 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feat, i) => (
          <motion.div
            key={feat.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.6 }}
            className="group p-6 bg-card rounded-2xl border border-cardBorder hover:border-primary/40 hover:shadow-[0_0_30px_rgba(255,59,59,0.1)] smooth-transition hover:-translate-y-1"
          >
            <div className="text-primary text-2xl font-bold font-syne mb-4 text-glow">
              {feat.id}
            </div>
            <h4 className="text-xl font-bold text-textWhite font-syne mb-2">
              {feat.title}
            </h4>
            <p className="text-textMuted text-sm">
              {feat.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
