import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

const headingLines = [
  { text: 'What Are You', tone: 'white' },
  { text: 'Looking', tone: 'red' },
  { text: 'For?', tone: 'red' },
];

const container = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.14, delayChildren: 0.06 } },
};

const child = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  return (
    <section className="relative flex min-h-[calc(100vh-80px)] flex-col items-center justify-center px-6 pb-28 pt-16 text-center">
      <div className="pointer-events-none absolute inset-x-0 top-[18%] h-[420px] bg-[radial-gradient(circle,rgba(227,52,47,0.16),transparent_58%)]" />

      <div className="relative z-10 flex max-w-[900px] flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="hero-badge mb-10"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#E3342F]" />
          <span>WELCOME TO SKLASSICS</span>
        </motion.div>

        <motion.div variants={container} initial="hidden" animate="visible" className="space-y-0">
          {headingLines.map((line) => (
            <motion.h1
              key={line.text}
              variants={child}
              className={`font-serif font-bold leading-[0.92] tracking-tight ${
                line.tone === 'red'
                  ? 'text-[#E3342F] drop-shadow-[0_0_28px_rgba(227,52,47,0.25)]'
                  : 'text-white'
              } text-[3.5rem] sm:text-[4.75rem] md:text-[5.5rem] lg:text-[6.25rem]`}
            >
              {line.text}
            </motion.h1>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-10 max-w-[620px] text-[17px] leading-[1.8] text-[#94A3B8]"
        >
          We design stunning websites for every need. Choose your category below to explore our sample
          designs and find your perfect match.
        </motion.p>
      </div>
    </section>
  );
}
