import { motion } from 'framer-motion';
import PageTransition from '../components/ui/PageTransition';

const tags = ['Live Sessions', 'Hands-on Labs', 'Expert Mentors', 'Certificates'];

export default function Workshops() {
  return (
    <PageTransition>
      <section className="relative min-h-[calc(100vh-80px)] overflow-hidden px-6 pb-20 pt-14 md:px-12 lg:px-20">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(34,197,94,0.08),transparent_50%),radial-gradient(ellipse_at_70%_80%,rgba(14,165,233,0.06),transparent_45%)]" />

        <div className="relative z-10 mx-auto max-w-[900px] text-center">
          <div className="mb-8 inline-flex rounded-full border border-lime-400/30 bg-lime-400/5 px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-lime-300">
            Workshops
          </div>
          <h1 className="font-serif text-[3.25rem] font-bold leading-[1.05] text-lime-300 md:text-[4.5rem] lg:text-[5rem]">
            Learn By Doing.
            <br />
            Build Real Skills.
          </h1>
          <p className="mx-auto mt-8 max-w-[580px] text-[17px] leading-[1.75] text-[#94a3b8]">
            Join immersive workshops designed for students and professionals — practical sessions, modern tools,
            and industry-ready outcomes.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-[13px] text-[#cbd5e1] backdrop-blur-sm"
              >
                {tag}
              </span>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <a href="#" className="rounded-full bg-lime-400 px-8 py-4 text-[15px] font-semibold text-[#041016] shadow-[0_12px_40px_rgba(163,230,53,0.25)]">
              Browse Workshops
            </a>
            <a href="/contact" className="rounded-full border border-lime-400/50 px-8 py-4 text-[15px] font-semibold text-lime-300">
              Contact Us
            </a>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative z-10 mx-auto mt-20 grid max-w-[1100px] grid-cols-1 gap-6 md:grid-cols-3"
        >
          {[
            { title: 'UI Design Sprint', date: 'June 18' },
            { title: 'AI Product Lab', date: 'June 24' },
            { title: 'Startup Hackathon', date: 'July 2' },
          ].map((w, i) => (
            <div
              key={w.title}
              className="overflow-hidden rounded-2xl border border-white/10 bg-[#0a1a28]/80 p-6 backdrop-blur-md"
            >
              <p className="text-[11px] uppercase tracking-wider text-lime-400/80">{w.date}</p>
              <h3 className="mt-3 font-serif text-xl font-bold text-white">{w.title}</h3>
            </div>
          ))}
        </motion.div>
      </section>
    </PageTransition>
  );
}
