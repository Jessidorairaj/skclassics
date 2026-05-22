import { motion } from 'framer-motion';

export default function CTASection() {
  return (
    <section className="w-full py-24 px-6 md:px-12 lg:px-24 flex justify-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative w-full max-w-5xl rounded-[3rem] bg-card border border-primary/20 overflow-hidden flex flex-col items-center text-center p-16 lg:p-24 shadow-[0_0_50px_rgba(255,59,59,0.1)]"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,59,59,0.15),transparent_60%)] pointer-events-none" />
        
        <h2 className="relative z-10 text-4xl md:text-5xl lg:text-6xl font-syne font-extrabold text-textWhite mb-6">
          Can't Find What You Need?
        </h2>
        <p className="relative z-10 text-textMuted max-w-2xl mb-10 text-lg">
          Let's discuss your custom requirements and build something extraordinary together.
        </p>
        
        <button className="relative z-10 px-8 py-4 rounded-full bg-primary text-white font-bold tracking-wide shadow-[0_0_20px_rgba(255,59,59,0.4)] hover:shadow-[0_0_40px_rgba(255,59,59,0.6)] hover:scale-105 smooth-transition">
          Get In Touch
        </button>
      </motion.div>
    </section>
  );
}
