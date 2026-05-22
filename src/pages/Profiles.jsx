import { User } from 'lucide-react';
import PageTransition from '../components/ui/PageTransition';
import CinematicHero from '../components/cinematic/CinematicHero';
import { MockPortfolio } from '../components/cinematic/MockPreview';

export default function Profiles() {
  return (
    <PageTransition>
      <CinematicHero
        breadcrumb="Home > Profile & Portfolio"
        badge={{ icon: <User className="h-3.5 w-3.5" />, text: 'PORTFOLIO DESIGNS' }}
        headingParts={[
          { text: 'Stunning Portfolios', block: true },
          { text: 'For Every ', block: true },
          { text: 'Designer', red: true, block: true },
        ]}
        description="Developer portfolios, designer showcases, photographer galleries, freelancer resumes — explore beautifully crafted profile website designs."
        featureTags={['Pixel Perfect', 'Responsive', 'Customizable']}
        primaryCta={{ label: 'Browse Designs', arrow: true, to: '/profiles' }}
        secondaryCta={{ label: 'Request Custom', to: '/contact' }}
        floatingCards={[]}
      >
        <div className="relative mx-auto h-[500px] w-full max-w-[620px]">
          <svg className="absolute inset-0 h-full w-full opacity-20" aria-hidden>
            <line x1="50%" y1="50%" x2="18%" y2="22%" stroke="#E3342F" strokeWidth="1" />
            <line x1="50%" y1="50%" x2="82%" y2="18%" stroke="#E3342F" strokeWidth="1" />
            <line x1="50%" y1="50%" x2="20%" y2="78%" stroke="#E3342F" strokeWidth="1" />
            <line x1="50%" y1="50%" x2="80%" y2="75%" stroke="#E3342F" strokeWidth="1" />
          </svg>
          {[
            { type: 'developer', label: 'Developer', pos: 'left-[0%] top-[6%]', rot: -5 },
            { type: 'designer', label: 'Designer', pos: 'right-[0%] top-[2%]', rot: 6 },
            { type: 'freelancer', label: 'Freelancer', pos: 'left-[4%] bottom-[4%]', rot: 4 },
            { type: 'photographer', label: 'Photographer', pos: 'right-[2%] bottom-[2%]', rot: -5 },
          ].map((card) => (
            <div key={card.label} className={`absolute ${card.pos}`} style={{ transform: `rotate(${card.rot}deg)` }}>
              <MockPortfolio type={card.type} />
              <p className="mt-2 text-center text-[11px] text-white">{card.label}</p>
            </div>
          ))}
          <div className="absolute left-1/2 top-[46%] z-10 -translate-x-1/2 rounded-xl border border-[#E3342F]/30 bg-[#0d1117]/95 px-5 py-4 text-center shadow-red-glow-sm">
            <p className="font-serif text-[2rem] font-bold leading-none text-[#E3342F]">50+</p>
            <p className="mt-1 text-[11px] text-white/90">Portfolio Designs</p>
          </div>
        </div>
      </CinematicHero>
    </PageTransition>
  );
}
