import { motion } from 'framer-motion';

export default function Newsletter() {
  return (
    <section className="w-full py-24 px-6 md:px-12 lg:px-24">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative max-w-6xl mx-auto rounded-[3rem] overflow-hidden bg-card border border-primary/20 p-12 md:p-20 text-center shadow-[0_0_40px_rgba(255,59,59,0.1)]"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent pointer-events-none" />
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />
        
        <h2 className="relative z-10 text-3xl md:text-5xl font-syne font-bold text-textWhite mb-4">
          Stay Updated
        </h2>
        <p className="relative z-10 text-textMuted max-w-xl mx-auto mb-10">
          Subscribe to our newsletter and never miss an update on the latest features and releases.
        </p>
        
        <form className="relative z-10 flex flex-col sm:flex-row items-center justify-center gap-4 max-w-lg mx-auto" onSubmit={(e) => e.preventDefault()}>
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full flex-1 px-6 py-4 rounded-full bg-background/50 backdrop-blur-md border border-cardBorder text-textWhite placeholder:text-textMuted focus:outline-none focus:border-primary/50 transition-colors"
          />
          <button className="w-full sm:w-auto px-8 py-4 rounded-full bg-primary text-white font-bold whitespace-nowrap shadow-[0_0_20px_rgba(255,59,59,0.35)] hover:shadow-[0_0_30px_rgba(255,59,59,0.5)] hover:scale-105 smooth-transition">
            Subscribe
          </button>
        </form>
      </motion.div>
    </section>
  );
}
