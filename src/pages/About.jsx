import { Lock } from 'lucide-react';
import { motion } from 'framer-motion';
import PageTransition from '../components/ui/PageTransition';
function CornerCard({ className, style, gradient }) {
  return (
    <motion.div
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      className={`absolute overflow-hidden rounded-2xl border border-white/10 shadow-card-cinematic ${className}`}
      style={style}
    >
      <div className={`h-[120px] w-[180px] bg-gradient-to-br ${gradient}`} />
    </motion.div>
  );
}

export default function About() {
  return (
    <PageTransition>
      <section className="relative min-h-[calc(100vh-80px)] overflow-hidden px-6 pb-20 pt-12 md:px-12">
        <CornerCard className="left-[4%] top-[14%]" style={{ transform: 'rotate(6deg)' }} gradient="from-[#0f2744] to-[#0a1628]" />
        <CornerCard className="right-[4%] top-[12%]" style={{ transform: 'rotate(-5deg)' }} gradient="from-[#1a1028] to-[#0f172a]" />
        <CornerCard className="left-[6%] bottom-[18%]" style={{ transform: 'rotate(5deg)' }} gradient="from-[#3b1a28] to-[#1a0a12]" />
        <CornerCard className="right-[6%] bottom-[16%]" style={{ transform: 'rotate(-6deg)' }} gradient="from-[#0f172a] to-black" />

        <div className="relative z-10 mx-auto max-w-[900px] text-center">
          <p className="mb-5 text-[13px] text-[#94A3B8]">Home &gt; About Us</p>
          <div className="hero-badge mx-auto mb-8">
            <Lock className="h-3.5 w-3.5" />
            <span>ABOUT US</span>
          </div>
          <h1 className="font-serif text-[3rem] font-bold leading-[1.05] md:text-[4rem] lg:text-[4.5rem]">
            <span className="text-white">About </span>
            <span className="text-[#E3342F]">SKLASSICS</span>
            <br />
            <span className="text-[#E3342F]">TECHNOLOGIES PVT LTD</span>
          </h1>
          <p className="mx-auto mt-8 max-w-[640px] text-[17px] leading-[1.75] text-[#94A3B8]">
            A trusted technology and service brand delivering innovative digital solutions, creative designs,
            and professional business services across India.
          </p>
          <div className="mx-auto mt-12 flex max-w-[720px] flex-wrap justify-center gap-10 md:gap-16">
            {[
              { value: '50+', label: 'Projects Delivered' },
              { value: '30+', label: 'Happy Clients' },
              { value: '3+', label: 'Years Experience' },
              { value: '100%', label: 'Client Satisfaction' },
            ].map((s) => (
              <div key={s.label}>
                <p className="font-serif text-[2.2rem] font-bold text-[#E3342F]">{s.value}</p>
                <p className="mt-2 text-[13px] text-[#94A3B8]">{s.label}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <a href="/contact" className="btn-primary-red">
              Get In Touch <span>→</span>
            </a>
            <a href="/our-works" className="btn-outline-red">
              Explore Our Work
            </a>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
