import { Link } from 'react-router-dom';
import { Rocket, Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="h-auto md:h-16 bg-white border-t border-gray-200 px-8 py-6 md:py-0 flex flex-col md:flex-row items-center justify-between shrink-0 label-caps text-gray-400">
      <div className="mb-4 md:mb-0">&copy; 2026 QuadrupleTech Engineering & Services Limited</div>
      <div className="flex gap-6 mb-4 md:mb-0">
        <span className="hover:text-brand-dark cursor-help">Lagos</span>
        <span className="hover:text-brand-dark cursor-help">Port Harcourt</span>
        <span className="hover:text-brand-dark cursor-help">Abuja</span>
      </div>
      <div className="text-brand-blue font-black tracking-widest uppercase">
        quadrupletechengineering.com
      </div>
    </footer>
  );
}
