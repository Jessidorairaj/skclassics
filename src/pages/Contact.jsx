import { Star, Mail, Clock, Globe, Headphones } from 'lucide-react';
import { motion } from 'framer-motion';
import PageTransition from '../components/ui/PageTransition';
import CinematicHero from '../components/cinematic/CinematicHero';

export default function Contact() {
  return (
    <PageTransition>
      <CinematicHero
        breadcrumb="Home > Contact"
        badge={{ icon: <Star className="h-3.5 w-3.5" />, text: 'GET IN TOUCH' }}
        headingParts={[
          { text: "Let's Build Something", block: true },
          { text: 'Extraordinary', red: true, block: true },
        ]}
        description="Have a project idea, need a consultation, or want to explore our services? We're here to turn your vision into reality."
        quote="Your success is our mission — let's start the conversation."
        primaryCta={{ label: 'Chat on WhatsApp', to: 'https://wa.me/6305490580' }}
        secondaryCta={{ label: 'Send Email', to: 'mailto:info@sklassics.com' }}
        floatingCards={[]}
      >
        <div className="relative mx-auto h-[500px] w-full max-w-[580px]">
          <div className="pointer-events-none absolute right-[8%] top-[30%] h-[220px] w-[220px] rounded-full border border-[#E3342F]/12" />
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="absolute left-[4%] top-[18%] overflow-hidden rounded-2xl border border-white/10 shadow-card-cinematic"
          >
            <img
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=600&auto=format&fit=crop"
              alt="Office"
              className="h-[200px] w-[280px] object-cover"
            />
            <div className="bg-[#0d1117]/95 px-4 py-3">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#E3342F]">OUR OFFICE</p>
              <p className="text-[13px] text-white">Visit us in Hyderabad</p>
            </div>
          </motion.div>
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, delay: 0.4 }}
            className="absolute right-[0%] top-[4%] flex items-center gap-3 rounded-2xl border border-white/10 bg-[#0d1117]/90 p-4 shadow-card-cinematic"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#E3342F]">
              <Mail className="h-5 w-5 text-white" />
            </div>
            <div>
              <p className="text-[14px] font-semibold text-white">Email Us</p>
              <p className="text-[12px] text-[#94A3B8]">info@sklassics.com</p>
            </div>
          </motion.div>
          <motion.div
            animate={{ y: [0, -9, 0] }}
            transition={{ duration: 5.2, repeat: Infinity, delay: 0.2 }}
            className="absolute right-[2%] bottom-[8%] overflow-hidden rounded-2xl border border-white/10 shadow-card-cinematic"
          >
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=500&auto=format&fit=crop"
              alt="Team"
              className="h-[160px] w-[240px] object-cover"
            />
            <div className="bg-[#0d1117]/95 px-4 py-3">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#E3342F]">OUR TEAM</p>
              <p className="text-[13px] text-white">Ready to help you</p>
            </div>
          </motion.div>
          <p className="absolute left-[18%] top-[62%] text-[12px] text-[#64748b]">6305490580</p>
        </div>
      </CinematicHero>
      <section className="border-t border-white/5 px-6 py-8 md:px-12">
        <div className="mx-auto flex max-w-[900px] flex-wrap justify-center gap-10">
          {[
            { icon: Clock, text: '24hr Response' },
            { icon: Globe, text: 'Global Clients' },
            { icon: Headphones, text: 'Dedicated Support' },
          ].map(({ icon: Icon, text }) => (
            <span key={text} className="flex items-center gap-2 text-[13px] text-[#94A3B8]">
              <Icon className="h-4 w-4 text-[#E3342F]" strokeWidth={1.5} />
              {text}
            </span>
          ))}
        </div>
      </section>
    </PageTransition>
  );
}
