
import React from 'react';
import { Link } from 'react-router-dom';
import { Package2, Instagram, Phone, MapPin, Mail, Music2 } from 'lucide-react';
import { COMPANY_NAME, INSTAGRAM_HANDLE, TIKTOK_HANDLE, PHONE_NUMBER } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 lg:gap-32">
          {/* Column 1: Brand & Identity */}
          <div className="space-y-8">
            <Link to="/" className="flex items-center space-x-3">
              <div className="bg-blue-600 p-2.5 rounded-xl">
                <Package2 className="h-7 w-7 text-white" />
              </div>
              <span className="text-2xl font-bold font-heading text-white tracking-tight">
                DELIVERY<span className="text-blue-500">REPUBLIC</span><span className="text-red-500">1</span>
              </span>
            </Link>
            <p className="text-slate-400 text-lg leading-relaxed">
              Nigeria's premium logistics partner. We deliver trust, speed, and reliability to your doorstep, nationwide and beyond.
            </p>
            <div className="flex space-x-5">
              <a href={`https://instagram.com/${INSTAGRAM_HANDLE.replace('@','')}`} target="_blank" className="bg-white/5 p-3 rounded-full hover:bg-blue-600 hover:text-white transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href={`https://tiktok.com/${TIKTOK_HANDLE}`} target="_blank" className="bg-white/5 p-3 rounded-full hover:bg-blue-600 hover:text-white transition-all">
                <Music2 className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Column 2: Navigation & Services Combined */}
          <div className="grid grid-cols-2 gap-8">
            <div>
              <h3 className="text-white font-bold text-lg mb-8 font-heading">Company</h3>
              <ul className="space-y-5 text-sm uppercase tracking-widest font-semibold">
                <li><Link to="/" className="hover:text-blue-500 transition-colors">Home</Link></li>
                <li><Link to="/about" className="hover:text-blue-500 transition-colors">About Us</Link></li>
                <li><Link to="/services" className="hover:text-blue-500 transition-colors">Services</Link></li>
                <li><Link to="/contact" className="hover:text-blue-500 transition-colors">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-bold text-lg mb-8 font-heading">Expertise</h3>
              <ul className="space-y-4 text-sm text-slate-400">
                <li className="hover:text-white transition-colors cursor-default">Lagos Express</li>
                <li className="hover:text-white transition-colors cursor-default">Air Cargo</li>
                <li className="hover:text-white transition-colors cursor-default">DHL Logistics</li>
                <li className="hover:text-white transition-colors cursor-default">Interstate</li>
                <li className="hover:text-white transition-colors cursor-default">Storage</li>
              </ul>
            </div>
          </div>

          {/* Column 3: Contact Details */}
          <div className="space-y-8">
            <h3 className="text-white font-bold text-lg mb-2 font-heading">Get in Touch</h3>
            <div className="space-y-6">
              <a href={`tel:${PHONE_NUMBER}`} className="flex items-center space-x-4 group">
                <div className="bg-blue-600/10 p-3 rounded-xl text-blue-500 group-hover:bg-blue-600 group-hover:text-white transition-all">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 uppercase tracking-widest font-bold">Call Support</div>
                  <div className="text-white font-bold">{PHONE_NUMBER}</div>
                </div>
              </a>
              <div className="flex items-center space-x-4">
                <div className="bg-blue-600/10 p-3 rounded-xl text-blue-500">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 uppercase tracking-widest font-bold">Email Us</div>
                  <div className="text-white font-bold">hello@deliveryrepublic1.com</div>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="bg-blue-600/10 p-3 rounded-xl text-blue-500">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 uppercase tracking-widest font-bold">Location</div>
                  <div className="text-white font-bold">Lagos, Nigeria</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-sm text-slate-500">© {new Date().getFullYear()} {COMPANY_NAME}. All rights reserved.</p>
          <div className="flex space-x-8 text-xs font-bold uppercase tracking-widest text-slate-500">
            <Link to="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
