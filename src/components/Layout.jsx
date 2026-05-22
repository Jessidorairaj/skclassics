import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import FloatingButtons from './FloatingButtons';
import CinematicBackground from './cinematic/CinematicBackground';

const lightRoutes = ['/lms'];
const tutorRoutes = ['/tutor'];
const noFooterRoutes = [
  '/ai-projects',
  '/our-works',
  '/web-designs',
  '/tutor',
  '/workshops',
  '/lms',
  '/wedding',
  '/profiles',
  '/about',
  '/contact',
];

export default function Layout() {
  const { pathname } = useLocation();
  const isLight = lightRoutes.includes(pathname);
  const isTutor = tutorRoutes.includes(pathname);
  const isWorkshops = pathname === '/workshops';
  const showFooter = !noFooterRoutes.includes(pathname);

  const theme = isLight ? 'light' : isTutor ? 'tutor' : 'dark';

  return (
    <div
      className={`relative min-h-screen w-full ${
        isLight ? 'bg-white text-gray-900' : isWorkshops ? 'text-white' : 'text-white'
      }`}
    >
      {!isLight && !isWorkshops && <CinematicBackground />}
      {isWorkshops && (
        <>
          <div className="pointer-events-none fixed inset-0 z-0 bg-[#041824]" />
          <div
            className="pointer-events-none fixed inset-0 z-[1] opacity-40"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E")`,
            }}
          />
          <div className="pointer-events-none fixed inset-0 z-[2] bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[length:80px_80px] opacity-30" />
        </>
      )}
      <Navbar theme={theme} />
      <main className={`relative z-10 ${isLight ? 'pt-nav-h bg-white' : 'pt-nav-h'}`}>
        <Outlet />
      </main>
      {showFooter && <Footer />}
      {!isLight && <FloatingButtons />}
    </div>
  );
}
