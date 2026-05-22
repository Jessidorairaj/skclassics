import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { cn } from '../lib/utils';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'AI Projects', path: '/ai-projects' },
  { name: 'Our Works', path: '/our-works' },
  { name: 'Web Designs', path: '/web-designs' },
  { name: 'Tutor', path: '/tutor' },
  { name: 'Workshops', path: '/workshops' },
  { name: 'LMS', path: '/lms' },
  { name: 'Wedding', path: '/wedding' },
  { name: 'Profiles', path: '/profiles' },
  { name: 'About Us', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

export default function Navbar({ theme = 'dark' }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isLight = theme === 'light';
  const isTutor = theme === 'tutor';

  if (isTutor) {
    return (
      <nav className="fixed inset-x-0 top-0 z-50 h-nav-h border-b border-white/5 bg-[#05070a]/90 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-[1400px] items-center justify-between px-6 md:px-12">
          <img src="/logo.png" alt="Sklassics" className="h-10 w-auto brightness-110" />
          <div className="hidden items-center gap-10 md:flex">
            {['Home', 'About', 'Courses', 'Features'].map((item) => (
              <a key={item} href="#" className="text-[14px] font-medium text-white/85 hover:text-white">
                {item}
              </a>
            ))}
          </div>
          <a href="#" className="rounded-full bg-gradient-to-r from-[#24d2c1] to-[#56e39f] px-7 py-3 text-[14px] font-bold text-[#041016] shadow-[0_12px_40px_rgba(36,210,193,0.35)]">
            Contact Us
          </a>
        </div>
      </nav>
    );
  }

  if (isLight) {
    return (
      <nav className="fixed inset-x-0 top-0 z-50 h-nav-h border-b border-gray-100 bg-white">
        <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between px-6 md:px-10">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600 to-purple-800 text-sm font-bold text-white">
              S
            </div>
            <span className="text-xl font-bold text-[#1e1033]">klassics</span>
          </div>
          <div className="hidden items-center gap-10 md:flex">
            <NavLink to="/lms" className="text-[15px] font-medium text-[#0d9488]">
              Home
            </NavLink>
            <a href="#" className="text-[15px] font-medium text-gray-800 hover:text-gray-900">
              About us
            </a>
            <a href="#" className="text-[15px] font-medium text-gray-800 hover:text-gray-900">
              Contact us
            </a>
          </div>
          <div className="hidden items-center gap-3 md:flex">
            <button type="button" className="rounded-lg border border-[#14b8a6] px-5 py-2 text-[14px] font-semibold text-[#0d9488]">
              Login
            </button>
            <button type="button" className="rounded-lg border border-[#14b8a6] px-5 py-2 text-[14px] font-semibold text-[#0d9488]">
              Register
            </button>
          </div>
        </div>
      </nav>
    );
  }

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-50 h-nav-h border-b border-white/[0.06] bg-[#05070a]/92 backdrop-blur-sm"
      >
        <div className="mx-auto flex h-full max-w-[1400px] items-center px-6 md:px-10 lg:px-14">
          <div className="w-[200px] flex-none">
            <img src="/logo.png" alt="Sklassics" className="h-[42px] w-auto" />
          </div>

          <div className="hidden flex-1 items-center justify-center gap-7 xl:gap-8 xl:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  cn(
                    'relative whitespace-nowrap pb-2 text-[13px] font-medium transition-colors duration-300',
                    isActive ? 'text-white' : 'text-[rgba(255,255,255,0.62)] hover:text-white'
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {link.name}
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute -bottom-[2px] left-0 right-0 mx-auto h-[2px] w-full max-w-[36px] rounded-full bg-[#E3342F]"
                        transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>

          <div className="ml-auto flex items-center gap-3">
            <NavLink
              to="/contact"
              className="hidden rounded-full bg-[#E3342F] px-7 py-[13px] text-[14px] font-semibold text-white shadow-red-glow-lg transition-all duration-300 hover:shadow-[0_24px_70px_rgba(227,52,47,0.38)] md:inline-flex"
            >
              Get Started
            </NavLink>
            <button
              type="button"
              aria-label="Open menu"
              className="rounded-lg border border-white/10 p-2 text-white xl:hidden"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-[#05070a]/98 backdrop-blur-xl xl:hidden"
          >
            <button
              type="button"
              aria-label="Close menu"
              className="absolute right-5 top-5 rounded-lg border border-white/10 p-2 text-white"
              onClick={() => setMobileMenuOpen(false)}
            >
              <X className="h-6 w-6" />
            </button>
            <div className="flex h-full flex-col items-center justify-center gap-6">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-xl font-medium text-white"
                >
                  {link.name}
                </NavLink>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
