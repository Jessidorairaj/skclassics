import { Brain } from 'lucide-react';
import PageTransition from '../components/ui/PageTransition';
import CinematicHero from '../components/cinematic/CinematicHero';

const aiImages = {
  deep: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=400&auto=format&fit=crop',
  gen: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=400&auto=format&fit=crop',
  vision: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?q=80&w=400&auto=format&fit=crop',
  agent: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=400&auto=format&fit=crop',
};

export default function AIProjects() {
  return (
    <PageTransition>
      <CinematicHero
        breadcrumb="Home > AI Projects"
        badge={{ icon: <Brain className="h-3.5 w-3.5" />, text: 'AI & DATA SCIENCE' }}
        headingParts={[
          { text: 'AI & Data Science', block: true },
          { text: 'Projects', red: true, block: true },
        ]}
        description="Transforming ideas into intelligent solutions — from predictive analytics to autonomous agents."
        quote="Real-world AI solutions for modern businesses"
        primaryCta={{ label: 'Start Your AI Project', arrow: true, to: '/contact' }}
        secondaryCta={{ label: 'View All Works', to: '/our-works' }}
        stats={[
          { value: '50+', label: 'AI Projects' },
          { value: '30+', label: 'Models Deployed' },
          { value: '40+', label: 'Clients Served' },
        ]}
        scrollIndicator
        floatingCards={[
          {
            label: 'DEEP LEARNING',
            sublabel: 'Neural networks & AI',
            image: aiImages.deep,
            className: 'left-[0%] top-[6%]',
            style: { transform: 'rotate(-6deg)' },
          },
          {
            label: 'GENERATIVE AI',
            sublabel: 'LLM-powered tools',
            image: aiImages.gen,
            className: 'right-[0%] top-[0%]',
            style: { transform: 'rotate(5deg)' },
          },
          {
            label: 'COMPUTER VISION',
            sublabel: 'Image analysis',
            image: aiImages.vision,
            className: 'left-[6%] bottom-[6%]',
            style: { transform: 'rotate(4deg)' },
          },
          {
            label: 'AGENTIC AI',
            sublabel: 'Autonomous agents',
            image: aiImages.agent,
            className: 'right-[4%] bottom-[2%]',
            style: { transform: 'rotate(-4deg)' },
          },
        ]}
      />
    </PageTransition>
  );
}
