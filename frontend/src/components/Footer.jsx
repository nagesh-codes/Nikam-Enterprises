import { Link } from 'react-router-dom';
import { Cpu, Mail, Phone, MapPin, ShieldCheck, Truck, CreditCard } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 mt-16">
      {/* Value Proposition Strip */}
      <div className="border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="flex items-center gap-3.5">
            <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">100% Genuine Warranty</h4>
              <p className="text-xs text-slate-400">Authorized dealer with official brand warranty</p>
            </div>
          </div>
          <div className="flex items-center gap-3.5">
            <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">Insured Express Shipping</h4>
              <p className="text-xs text-slate-400">Safe pan-India delivery in 2–4 business days</p>
            </div>
          </div>
          <div className="flex items-center gap-3.5">
            <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400">
              <CreditCard className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">Flexible Payments</h4>
              <p className="text-xs text-slate-400">UPI, Cards, NetBanking & Cash on Delivery</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div className="space-y-4">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white">
              <Cpu className="w-5 h-5" />
            </div>
            <span className="text-lg font-extrabold text-white">Nikam Enterprises</span>
          </Link>
          <p className="text-sm text-slate-400 leading-relaxed">
            Your trusted destination for flagship laptops, smartphones, pro audio, cameras, and smart home electronics since 2014.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-white mb-4">Shop Categories</h4>
          <ul className="space-y-2.5 text-sm text-slate-400">
            <li><Link to="/products?category=laptops" className="hover:text-white transition">Laptops & Ultrabooks</Link></li>
            <li><Link to="/products?category=smartphones" className="hover:text-white transition">5G Smartphones</Link></li>
            <li><Link to="/products?category=audio" className="hover:text-white transition">Headphones & Speakers</Link></li>
            <li><Link to="/products?category=cameras" className="hover:text-white transition">Mirrorless Cameras</Link></li>
            <li><Link to="/products?category=gaming" className="hover:text-white transition">Gaming & Peripherals</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-white mb-4">Customer Service</h4>
          <ul className="space-y-2.5 text-sm text-slate-400">
            <li><Link to="/orders" className="hover:text-white transition">Track My Order</Link></li>
            <li><Link to="/profile" className="hover:text-white transition">Account Settings</Link></li>
            <li><Link to="/wishlist" className="hover:text-white transition">Saved Wishlist</Link></li>
            <li><Link to="/about" className="hover:text-white transition">About Nikam Enterprises</Link></li>
            <li><Link to="/contact" className="hover:text-white transition">Contact & Support</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-white mb-4">Headquarters & Store</h4>
          <ul className="space-y-3 text-sm text-slate-400">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
              <span>Nikam Towers, MG Road, Camp, Pune, Maharashtra 411001</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-blue-400 shrink-0" />
              <span>+91 98220 11223</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-blue-400 shrink-0" />
              <span>support@nikamenterprises.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800 py-5 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>© {new Date().getFullYear()} Nikam Enterprises Electronics Pvt. Ltd. All rights reserved.</span>
          <span>Built with React, Spring Boot & PostgreSQL</span>
        </div>
      </div>
    </footer>
  );
}
