import { motion } from 'framer-motion';

export default function FloatingShowcaseCard({
  label,
  sublabel,
  image,
  className = '',
  style = {},
  delay = 0,
  children,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`absolute ${className}`}
      style={style}
    >
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5 + delay, repeat: Infinity, ease: 'easeInOut' }}
        className="relative"
      >
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d1117] shadow-card-cinematic">
          {image ? (
            <img src={image} alt={label} className="h-[130px] w-[200px] object-cover object-center" />
          ) : (
            children
          )}
        </div>
        {label && (
          <div className="mt-3 text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#E3342F]">{label}</p>
            {sublabel && <p className="mt-1 text-[13px] text-[#94A3B8]">{sublabel}</p>}
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
