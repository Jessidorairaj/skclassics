import { Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import PageTransition from '../components/ui/PageTransition';
import CinematicHero from '../components/cinematic/CinematicHero';

export default function Wedding() {
  return (
    <PageTransition>
      <CinematicHero
        breadcrumb=""
        badge={{ icon: <Sparkles className="h-3.5 w-3.5" />, text: 'YOUR WEDDING JOURNEY STARTS HERE' }}
        headingParts={[
          { text: 'Find the ', block: true },
          { text: 'Perfect', red: true },
          { text: ' Wedding Platform', block: true },
        ]}
        description="Helping you discover the best wedding platforms and support services in one place."
        featureTags={['Verified Platforms', 'Multi-Faith', '24/7 Support']}
        primaryCta={{ label: 'Explore Websites', arrow: true, to: '/web-designs' }}
        secondaryCta={{ label: 'Contact Us', to: '/contact' }}
        floatingCards={[]}
      >
        <div className="relative mx-auto h-[520px] w-full max-w-[600px]">
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[280px] w-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#E3342F]/15" />
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="absolute right-[2%] top-[2%] overflow-hidden rounded-2xl border border-white/10 shadow-card-cinematic"
          >
            <img
              src="https://images.unsplash.com/photo-1606800052052-a08af8348e18?q=80&w=600&auto=format&fit=crop"
              alt="Couple"
              className="h-[340px] w-[220px] object-cover"
            />
            <div className="absolute bottom-4 left-4 rounded-full border border-white/10 bg-black/60 px-3 py-1.5 text-[10px] text-white">
              ♥ 25K+ Happy Couples
            </div>
          </motion.div>
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, delay: 0.3 }}
            className="absolute left-[8%] top-[4%] overflow-hidden rounded-xl border border-white/10"
          >
            <img
              src="https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=400&auto=format&fit=crop"
              alt="Bouquet"
              className="h-[120px] w-[120px] object-cover"
            />
          </motion.div>
          <motion.div
            animate={{ y: [0, -7, 0] }}
            transition={{ duration: 4.8, repeat: Infinity, delay: 0.6 }}
            className="absolute left-[22%] top-[38%] overflow-hidden rounded-xl border border-white/10"
          >
            <img
              src="https://images.unsplash.com/photo-1606800053569-1c0e0a0e0b0a?q=80&w=400&auto=format&fit=crop"
              alt="Ring"
              className="h-[100px] w-[100px] object-cover"
            />
          </motion.div>
          <motion.div
            animate={{ y: [0, -9, 0] }}
            transition={{ duration: 5.2, repeat: Infinity, delay: 0.2 }}
            className="absolute right-[18%] bottom-[4%] overflow-hidden rounded-2xl border border-white/10"
          >
            <img
              src="https://images.unsplash.com/photo-1519167758481-83f550bb49b0?q=80&w=500&auto=format&fit=crop"
              alt="Venue"
              className="h-[180px] w-[160px] object-cover"
            />
          </motion.div>
        </div>
      </CinematicHero>
    </PageTransition>
  );
}
