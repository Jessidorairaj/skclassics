import { Sparkles, Briefcase } from 'lucide-react';
import PageTransition from '../components/ui/PageTransition';
import CinematicHero from '../components/cinematic/CinematicHero';

function WorkCard({ label, title, className, style, gradient }) {
  return (
    <div className={`absolute ${className}`} style={style}>
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#111827] shadow-card-cinematic">
        <div className={`h-[130px] w-[200px] bg-gradient-to-br ${gradient} p-3`}>
          <div className="mb-2 h-2 w-20 rounded bg-white/20" />
          <div className="h-16 rounded-lg bg-black/30" />
        </div>
        <div className="border-t border-white/10 bg-[#0d1117] px-3 py-2">
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#E3342F]">{label}</p>
          <p className="text-[12px] text-white">{title}</p>
        </div>
      </div>
    </div>
  );
}

export default function OurWorks() {
  return (
    <PageTransition>
      <CinematicHero
        breadcrumb="Home > Works"
        badge={{ icon: <Sparkles className="h-3.5 w-3.5" />, text: 'OUR PORTFOLIO' }}
        headingParts={[
          { text: "Websites & Apps We've", block: true },
          { text: 'Designed & Built', red: true, block: true },
        ]}
        description="From hostels to fintech, AI platforms to ride-sharing — explore the diverse range of web solutions we've crafted for our clients."
        quote="Turning visions into high-performance digital products"
        primaryCta={{ label: 'Start a Project', arrow: true, to: '/contact' }}
        secondaryCta={{ label: 'View Designs', to: '/web-designs' }}
        stats={[
          { value: '12+', label: 'Projects' },
          { value: '8+', label: 'Industries' },
          { value: '100%', label: 'Client Satisfaction' },
        ]}
        floatingCards={[]}
      >
        <div className="relative mx-auto h-[500px] w-full max-w-[620px]">
          <WorkCard label="HOSTEL BOOKING" title="Full-stack platform" className="left-[0%] top-[6%]" style={{ transform: 'rotate(-5deg)' }} gradient="from-[#1e1030] to-[#0f172a]" />
          <WorkCard label="HOTEL WEBSITE" title="Luxury booking site" className="right-[0%] top-[2%]" style={{ transform: 'rotate(6deg)' }} gradient="from-slate-100 to-slate-300" />
          <WorkCard label="E-COMMERCE" title="Shopping platform" className="left-[6%] bottom-[6%]" style={{ transform: 'rotate(4deg)' }} gradient="from-[#3b1018] to-[#1a0a0a]" />
          <WorkCard label="REAL ESTATE" title="Property listings" className="right-[2%] bottom-[2%]" style={{ transform: 'rotate(-5deg)' }} gradient="from-[#0f172a] to-black" />
          <div className="absolute left-1/2 top-1/2 z-10 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#E3342F]/40 bg-[#0d1117] shadow-red-glow-sm">
              <Briefcase className="h-6 w-6 text-[#E3342F]" strokeWidth={1.5} />
            </div>
            <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.3em] text-[#E3342F]">WORKS</p>
          </div>
        </div>
      </CinematicHero>
    </PageTransition>
  );
}
