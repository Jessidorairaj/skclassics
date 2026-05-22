import { motion } from 'framer-motion';
import { ArrowRight, Star } from 'lucide-react';
import PageTransition from '../components/ui/PageTransition';

export default function Tutor() {
  return (
    <PageTransition>
      <section className="relative min-h-[calc(100vh-80px)] overflow-hidden bg-[#05070a] px-6 pb-16 pt-12 md:px-12 lg:px-16">
        <div className="pointer-events-none absolute left-0 top-[20%] h-[400px] w-[400px] rounded-full bg-[#24d2c1]/10 blur-[100px]" />
        <div className="pointer-events-none absolute right-0 top-[10%] h-[350px] w-[350px] rounded-full bg-purple-600/10 blur-[100px]" />

        <div className="relative z-10 mx-auto grid max-w-[1300px] items-center gap-12 lg:grid-cols-[42%_58%]">
          <div>
            <h1 className="text-[2.75rem] font-bold leading-[1.08] tracking-tight md:text-[3.5rem] lg:text-[4rem]">
              <span className="text-gradient-tutor">Smart Tutoring</span>
              <br />
              <span className="text-white">Built for Real</span>
              <br />
              <span className="text-white">Results</span>
            </h1>
            <p className="mt-7 max-w-[480px] text-[16px] leading-[1.75] text-[#9ca3af]">
              At Sklassics, we combine expert tutors with AI-powered insights to help students learn faster,
              understand deeper, and perform better in every subject.
            </p>
            <a
              href="#"
              className="mt-9 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#24d2c1] to-[#56e39f] px-8 py-4 text-[15px] font-semibold text-white shadow-[0_16px_50px_rgba(36,210,193,0.35)]"
            >
              Contact Us <ArrowRight className="h-4 w-4" />
            </a>
            <div className="mt-14 flex flex-wrap gap-12">
              {[
                { value: '50K+', label: 'Students' },
                { value: '500+', label: 'Courses' },
                { value: '4.9', label: 'Rating', star: true },
              ].map((s) => (
                <div key={s.label}>
                  <p className="flex items-center gap-1 text-[2rem] font-bold text-white">
                    {s.value}
                    {s.star && <Star className="h-5 w-5 fill-amber-400 text-amber-400" />}
                  </p>
                  <p className="mt-1 text-[13px] text-[#9ca3af]">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9 }}
            className="relative overflow-hidden rounded-[2rem] border border-white/10 shadow-[0_30px_80px_rgba(0,0,0,0.4)]"
          >
            <div className="aspect-[16/10] bg-gradient-to-br from-[#0d9488] via-[#6366f1] to-[#a855f7] p-8">
              <div className="relative flex h-full items-center justify-center">
                <div className="h-40 w-32 rounded-lg bg-gradient-to-br from-cyan-200/30 to-blue-500/40 shadow-[0_0_60px_rgba(255,255,255,0.2)]" />
                <div className="absolute -left-4 bottom-8 h-12 w-12 rounded-full bg-amber-400/80 blur-sm" />
                <div className="absolute right-8 top-6 h-16 w-16 rounded-full bg-purple-500/60 blur-sm" />
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
}
