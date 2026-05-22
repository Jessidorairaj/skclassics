import { Globe, Palette } from 'lucide-react';
import PageTransition from '../components/ui/PageTransition';
import CinematicHero from '../components/cinematic/CinematicHero';
import { MockRestaurant, MockSaas, MockHealthcare, MockTravel } from '../components/cinematic/MockPreview';

export default function WebDesigns() {
  return (
    <PageTransition>
      <CinematicHero
        breadcrumb="Home > Website Designs"
        badge={{ icon: <Globe className="h-3.5 w-3.5" />, text: 'WEB DESIGNS' }}
        headingParts={[
          { text: 'Professional ', block: true },
          { text: 'Website Designs', red: true },
          { text: ' for Every', block: true },
          { text: 'Industry', block: true },
        ]}
        description="From restaurants to SaaS, healthcare to travel — explore premium website designs crafted for businesses of all kinds."
        quote="Pixel-perfect designs that convert visitors into customers"
        primaryCta={{ label: 'Get Custom Design', arrow: true, to: '/contact' }}
        secondaryCta={{ label: 'View All Works', to: '/our-works' }}
        stats={[
          { value: '20+', label: 'Designs' },
          { value: '6+', label: 'Industries' },
          { value: '100%', label: 'Responsive' },
        ]}
        floatingCards={[
          {
            label: 'RESTAURANT',
            sublabel: 'Luxury dining website',
            className: 'left-[18%] top-[4%]',
            style: { transform: 'rotate(3deg)' },
            children: <MockRestaurant />,
          },
          {
            label: 'SAAS',
            sublabel: 'Modern SaaS platform',
            className: 'right-[0%] top-[0%]',
            style: { transform: 'rotate(-4deg)' },
            children: <MockSaas />,
          },
          {
            label: 'HEALTHCARE',
            sublabel: 'Medical platform',
            className: 'left-[4%] bottom-[10%]',
            style: { transform: 'rotate(-3deg)' },
            children: <MockHealthcare />,
          },
          {
            label: 'TRAVEL',
            sublabel: 'Booking platform',
            className: 'right-[2%] bottom-[6%]',
            style: { transform: 'rotate(5deg)' },
            children: <MockTravel />,
          },
        ]}
        centerElement={
          <div className="absolute left-[42%] top-[48%] z-10 flex flex-col items-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#E3342F]/40 bg-[#0d1117]">
              <Palette className="h-5 w-5 text-[#E3342F]" />
            </div>
            <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.25em] text-[#E3342F]">PREMIUM</p>
          </div>
        }
      />
    </PageTransition>
  );
}
