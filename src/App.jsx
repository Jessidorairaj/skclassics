import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Lenis from 'lenis';
import Layout from './components/Layout';
import Home from './pages/Home';

// Placeholder imports for remaining 10 pages
import AIProjects from './pages/AIProjects';
import OurWorks from './pages/OurWorks';
import WebDesigns from './pages/WebDesigns';
import Tutor from './pages/Tutor';
import Workshops from './pages/Workshops';
import LMS from './pages/LMS';
import Wedding from './pages/Wedding';
import Profiles from './pages/Profiles';
import About from './pages/About';
import Contact from './pages/Contact';

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/ai-projects" element={<AIProjects />} />
          <Route path="/our-works" element={<OurWorks />} />
          <Route path="/web-designs" element={<WebDesigns />} />
          <Route path="/tutor" element={<Tutor />} />
          <Route path="/workshops" element={<Workshops />} />
          <Route path="/lms" element={<LMS />} />
          <Route path="/wedding" element={<Wedding />} />
          <Route path="/profiles" element={<Profiles />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Route>
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      smooth: true,
    });
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  return (
    <Router>
      <AnimatedRoutes />
    </Router>
  );
}
