import PageTransition from '../components/ui/PageTransition';
import Hero from '../components/Hero';
import { HomePreviewCards } from '../components/CardGrid';
import CardGrid from '../components/CardGrid';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <PageTransition>
      <Hero />
      <HomePreviewCards />
      <CardGrid />
      <Footer />
    </PageTransition>
  );
}
