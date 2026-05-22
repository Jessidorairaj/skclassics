import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Briefcase, Globe, GraduationCap, Presentation, BookOpen, Bot, Heart, User, Car, HelpCircle, Brain } from 'lucide-react';

const cards = [
  {
    id: 1,
    title: 'Our Works',
    path: '/our-works',
    subtitle: 'Real-world projects & applications',
    description:
      "Hostel booking, e-commerce, food delivery, real estate, fitness apps — full-stack projects we've built and delivered.",
    icon: Briefcase,
    topLabel: '12+ Projects',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop',
    cta: 'Explore Designs',
  },
  {
    id: 2,
    title: 'Website Designs',
    path: '/web-designs',
    subtitle: 'Business & industry-specific websites',
    description:
      'Restaurant, SaaS, healthcare, law firm, gym, travel — premium website designs crafted for every industry.',
    icon: Globe,
    topLabel: '6+ Designs',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200&auto=format&fit=crop',
    cta: 'Explore Designs',
  },
  {
    id: 3,
    title: 'Tutor',
    path: '/tutor',
    subtitle: 'Online tutoring platform',
    description:
      'Learn with guided support, tutor-led sessions, and structured educational resources through the Sklassics Tutor platform.',
    icon: GraduationCap,
    topLabel: 'Learning',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop',
    cta: 'Visit Platform',
  },
  {
    id: 4,
    title: 'Workshops',
    path: '/workshops',
    subtitle: 'Practical learning sessions',
    description:
      'Hands-on workshops for students and professionals to learn practical skills, modern tools, and real-world technologies.',
    icon: Presentation,
    topLabel: 'Workshops',
    image: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?q=80&w=1200&auto=format&fit=crop',
    cta: 'Visit Platform',
  },
  {
    id: 5,
    title: 'LMS',
    path: '/lms',
    subtitle: 'Student learning advanced technologies',
    description:
      'A student learning platform for advanced technologies, structured courses, skill development, and career-focused learning.',
    icon: BookOpen,
    topLabel: 'Courses',
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1200&auto=format&fit=crop',
    cta: 'Visit Platform',
  },
  {
    id: 6,
    title: 'AI Interview',
    path: '/ai-projects',
    subtitle: 'AI-powered interview platform',
    description:
      'Practice interviews, generate smart questions, and improve candidate readiness with an AI-powered interview experience.',
    icon: Bot,
    topLabel: 'AI Interview',
    image: 'https://images.unsplash.com/photo-1518779578993-ec3579fee39f?q=80&w=1200&auto=format&fit=crop',
    cta: 'Visit Platform',
  },
  {
    id: 7,
    title: 'Wedding Websites',
    path: '/wedding',
    subtitle: 'Multi-faith wedding platform discovery',
    description:
      'Explore curated wedding platforms for Hindu, Muslim, and Christian ceremonies — venue support, vendor connections, and planning tools.',
    icon: Heart,
    topLabel: 'Wedding',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop',
    cta: 'Explore Designs',
  },
  {
    id: 8,
    title: 'Profile & Portfolio',
    path: '/profiles',
    subtitle: 'Stunning personal & professional profiles',
    description:
      'Developer portfolios, designer showcases, photographer galleries, freelancer resumes — beautifully crafted profile websites.',
    icon: User,
    topLabel: '6+ Designs',
    image: 'https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?q=80&w=1200&auto=format&fit=crop',
    cta: 'Explore Designs',
  },
  {
    id: 9,
    title: 'Car Rental',
    path: '/our-works',
    subtitle: 'Reliable car rental service',
    description:
      'Find rental cars for local travel, outstation trips, business travel, and comfortable journeys through Hanuman Cars.',
    icon: Car,
    topLabel: 'Car Rental',
    image: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?q=80&w=1200&auto=format&fit=crop',
    cta: 'Visit Platform',
  },
];

const homePreviewCards = [
  {
    title: 'Fun-Fix-Ride...',
    tag: 'Ride Booking',
    icon: Car,
    image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=1200&auto=format&fit=crop',
  },
  {
    title: 'Sklassics Quiz...',
    tag: 'Quiz Platform',
    icon: HelpCircle,
    image: 'https://images.unsplash.com/photo-1434030214721-ab48e168978f?q=80&w=1200&auto=format&fit=crop',
  },
  {
    title: 'AI Projects...',
    tag: '30+ Projects',
    icon: Brain,
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop',
    tagRed: true,
  },
];

export function HomePreviewCards() {
  return (
    <section className="relative w-full px-6 pb-24 md:px-12 lg:px-20">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-6 md:grid-cols-3">
        {homePreviewCards.map((card, i) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.7 }}
          >
            <div className="group relative overflow-hidden rounded-[20px] border border-white/[0.08]">
              <div className="relative h-[200px] overflow-hidden">
                <img src={card.image} alt="" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#05070a]/90 via-[#05070a]/20 to-transparent" />
                <button type="button" className="absolute left-4 top-4 flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-black/40 text-white">
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <span
                  className={`absolute right-4 top-4 rounded-full px-3 py-1 text-[11px] font-medium ${
                    card.tagRed ? 'bg-[#E3342F]/90 text-white' : 'border border-white/15 bg-black/50 text-white/90'
                  }`}
                >
                  {card.tag}
                </span>
                <div className="absolute bottom-4 left-4 flex h-10 w-10 items-center justify-center rounded-lg border border-[#E3342F]/40 bg-black/50">
                  <card.icon className="h-5 w-5 text-[#E3342F]" strokeWidth={1.5} />
                </div>
              </div>
              <h3 className="mt-4 font-serif text-[1.35rem] font-bold text-white">{card.title}</h3>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default function CardGrid() {
  return (
    <section className="relative w-full px-6 py-20 md:px-12 lg:px-20">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
        className="mx-auto grid max-w-[1200px] grid-cols-1 gap-6 lg:grid-cols-3"
      >
        {cards.map((card) => (
          <motion.div
            key={card.id}
            variants={{ hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7 } } }}
          >
            <Link
              to={card.path}
              className="group block overflow-hidden rounded-[24px] border border-white/[0.07] bg-[#0d1117]/95 shadow-card-cinematic transition-transform duration-500 hover:-translate-y-1"
            >
              <div className="relative h-[240px] overflow-hidden">
                <img src={card.image} alt={card.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d1117] via-transparent to-transparent" />
                <div className="absolute left-5 top-5 flex h-11 w-11 items-center justify-center rounded-xl border border-[#E3342F]/30 bg-[#05070a]/80">
                  <card.icon className="h-5 w-5 text-[#E3342F]" strokeWidth={1.5} />
                </div>
                <span className="absolute right-5 top-5 rounded-full border border-white/10 bg-[#05070a]/75 px-3 py-1.5 text-[12px] text-white">
                  {card.topLabel}
                </span>
              </div>
              <div className="p-8">
                <h3 className="font-serif text-[1.75rem] font-bold text-white">{card.title}</h3>
                <p className="mt-2 text-[13px] font-semibold text-[#E3342F]">{card.subtitle}</p>
                <p className="mt-4 text-[14px] leading-[1.7] text-[#94A3B8]">{card.description}</p>
                <div className="mt-7 flex items-center justify-between">
                  <span className="flex items-center gap-2 text-[14px] font-medium text-[#E3342F]">
                    {card.cta} <ArrowRight className="h-4 w-4" />
                  </span>
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white transition-colors group-hover:border-[#E3342F] group-hover:bg-[#E3342F]">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
