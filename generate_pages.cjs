const fs = require('fs');
const path = require('path');

const pages = [
  { name: 'AIProjects', title: 'Futuristic AI Projects', subtitle: 'Explore cutting edge AI models and real-time inference demos.' },
  { name: 'OurWorks', title: 'Our Selected Works', subtitle: 'A curated selection of our finest cinematic digital experiences.' },
  { name: 'WebDesigns', title: 'Web Designs Portfolio', subtitle: 'Award-winning web designs built for modern brands.' },
  { name: 'Tutor', title: 'Tutor Marketplace', subtitle: 'Find premium mentors and accelerate your learning journey.' },
  { name: 'Workshops', title: 'Live Events & Workshops', subtitle: 'Join live futuristic workshops hosted by industry experts.' },
  { name: 'LMS', title: 'Learning Management Dashboard', subtitle: 'Track your progress across all courses in one premium dashboard.' },
  { name: 'Wedding', title: 'Luxury Wedding Themes', subtitle: 'Elegant, golden mandala inspired digital wedding invitations.' },
  { name: 'Profiles', title: 'Developer & Designer Profiles', subtitle: 'Explore minimal, glassmorphism portfolios.' },
  { name: 'About', title: 'Who We Are', subtitle: 'Pioneering the future of digital experiences with cutting-edge technology.' },
  { name: 'Contact', title: 'Get In Touch', subtitle: 'Lets build something extraordinary together.' }
];

const template = (name, title, subtitle) => `import { motion } from 'framer-motion';
import PageTransition from '../components/ui/PageTransition';

export default function ${name}() {
  return (
    <PageTransition>
      <div className="w-full min-h-[80vh] px-6 py-32 flex flex-col items-center justify-center text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl font-serif font-bold text-white mb-6"
        >
          ${title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg text-textMuted max-w-2xl mb-12"
        >
          ${subtitle}
        </motion.p>
        
        {/* Placeholder Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-7xl">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="h-[300px] rounded-3xl bg-card border border-cardBorder overflow-hidden relative group smooth-transition hover:-translate-y-2 hover:border-primary/50 hover:shadow-[0_0_40px_rgba(255,59,59,0.15)]"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent z-10 opacity-80" />
              <img src={'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600&auto=format&fit=crop'} className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 blur-[2px] group-hover:blur-0" alt="" />
              <div className="absolute bottom-6 left-6 z-20 text-left">
                <p className="text-primary text-xs font-bold uppercase tracking-wider mb-2">Category {i}</p>
                <h3 className="text-xl font-bold text-white">Project Sample {i}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </PageTransition>
  );
}
`;

pages.forEach(p => {
  fs.writeFileSync(path.join(process.cwd(), 'src', 'pages', p.name + '.jsx'), template(p.name, p.title, p.subtitle));
});
console.log("Generated all pages.");
