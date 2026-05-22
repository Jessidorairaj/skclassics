import { MessageSquare, Camera, Briefcase, Code } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative w-full border-t border-cardBorder pt-20 pb-8 px-6 md:px-12 lg:px-24 bg-background">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        
        {/* Brand */}
        <div className="flex flex-col">
          <h2 className="text-2xl font-syne font-bold text-textWhite mb-6">SKLASSICS TECHNOLOGIES PVT LTD</h2>
          <p className="text-textMuted text-sm mb-6 max-w-xs">
            Business web platforms, AI products, and digital learning systems built for scale and performance.
          </p>
          <div className="flex gap-4">
            {[MessageSquare, Camera, Briefcase, Code].map((Icon, i) => (
              <a key={i} href="#" className="w-10 h-10 rounded-full border border-cardBorder flex items-center justify-center text-textMuted hover:text-primary hover:border-primary hover:shadow-[0_0_15px_rgba(255,59,59,0.3)] smooth-transition">
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Explore */}
        <div className="flex flex-col">
          <h3 className="text-lg font-bold text-textWhite mb-6">Services</h3>
          <ul className="flex flex-col gap-3">
            {['Web Design', 'AI Platforms', 'LMS Solutions', 'Workshops', 'Mentoring'].map(link => (
              <li key={link}><a href="#" className="text-textMuted hover:text-primary text-sm smooth-transition">{link}</a></li>
            ))}
          </ul>
        </div>

        {/* Company */}
        <div className="flex flex-col">
          <h3 className="text-lg font-bold text-textWhite mb-6">Company</h3>
          <ul className="flex flex-col gap-3">
            {['About Us', 'Contact', 'Careers', 'Clients', 'Privacy Policy'].map(link => (
              <li key={link}><a href="#" className="text-textMuted hover:text-primary text-sm smooth-transition">{link}</a></li>
            ))}
          </ul>
        </div>

        {/* Working Hours */}
        <div className="flex flex-col">
          <h3 className="text-lg font-bold text-textWhite mb-6">Contact</h3>
          <div className="bg-card border border-cardBorder p-6 rounded-2xl">
            <p className="text-textMuted text-sm mb-2">Email: <a href="mailto:contact@sklassics.com" className="text-primary hover:underline">contact@sklassics.com</a></p>
            <p className="text-textMuted text-sm mb-4">Location: <span className="text-textWhite font-medium">Bengaluru, India</span></p>
            <p className="text-textMuted text-sm">Phone: <span className="text-textWhite font-medium">+91 80 1234 5678</span></p>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto pt-8 border-t border-cardBorder flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-textMuted text-xs">© {new Date().getFullYear()} SKLASSICS TECHNOLOGIES PVT LTD. All rights reserved.</p>
        <div className="flex gap-4">
          <a href="#" className="text-textMuted hover:text-textWhite text-xs smooth-transition">Privacy</a>
          <a href="#" className="text-textMuted hover:text-textWhite text-xs smooth-transition">Terms</a>
          <a href="#" className="text-textMuted hover:text-textWhite text-xs smooth-transition">Sitemap</a>
        </div>
      </div>
    </footer>
  );
}
