import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ChevronDown, Rocket } from 'lucide-react';

const navLinks = [
  { name: 'Home', path: '/' },
  { 
    name: 'About', 
    path: '/about',
    subLinks: [
      { name: 'Our Story', path: '/about/story' },
      { name: 'Team', path: '/about/team' },
    ]
  },
  { 
    name: 'Services', 
    path: '/services',
    subLinks: [
      { name: 'Mechanical', path: '/services/mechanical' },
      { name: 'Electrical', path: '/services/electrical' },
      { name: 'Civil/Structural', path: '/services/civil' },
    ]
  },
  { 
    name: 'Projects', 
    path: '/projects',
    subLinks: [
      { name: 'Case Studies', path: '/projects/cases' },
      { name: 'Gallery', path: '/projects/gallery' },
    ]
  },
  { 
    name: 'Industries', 
    path: '/industries',
    subLinks: [
      { name: 'Oil & Gas', path: '/industries/oil-gas' },
      { name: 'Power', path: '/industries/power' },
      { name: 'Manufacturing', path: '/industries/manufacturing' },
    ]
  },
  { name: 'Careers', path: '/careers' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-brand-dark py-3' : 'bg-brand-dark/90 backdrop-blur-sm py-4'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center text-white">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 bg-brand-blue flex items-center justify-center font-black text-xl">QT</div>
          <div className="flex flex-col leading-none">
            <span className="font-display font-black text-lg tracking-tighter uppercase whitespace-nowrap">QuadrupleTech</span>
            <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-brand-yellow">Engineering & Services</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <div key={link.name} className="relative group">
              <Link 
                to={link.path}
                className={`label-caps hover:text-brand-blue transition-colors flex items-center gap-1 ${
                  location.pathname === link.path ? 'text-brand-blue' : 'text-white/70'
                }`}
              >
                {link.name}
              </Link>
            </div>
          ))}
          <Link 
            to="/contact" 
            className="bg-brand-red text-white px-5 py-2 text-[11px] font-black uppercase tracking-widest hover:brightness-110 transition-all active:scale-95"
          >
            Get a Quote
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button className="lg:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-b border-gray-100 overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col gap-6">
              {navLinks.map((link) => (
                <div key={link.name}>
                  <Link 
                    to={link.path}
                    className="text-lg font-medium text-brand-dark flex justify-between items-center"
                    onClick={() => setIsOpen(false)}
                  >
                    {link.name}
                  </Link>
                  {link.subLinks && (
                    <div className="mt-4 pl-4 flex flex-col gap-4 border-l-2 border-gray-100">
                      {link.subLinks.map((sub) => (
                        <Link
                          key={sub.name}
                          to={sub.path}
                          className="text-sm text-gray-500 hover:text-brand-blue"
                          onClick={() => setIsOpen(false)}
                        >
                          {sub.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <Link 
                to="/contact" 
                className="bg-brand-blue text-white w-full py-4 rounded-xl font-medium text-center shadow-lg"
                onClick={() => setIsOpen(false)}
              >
                Get a Quote
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
