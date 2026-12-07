import { Award, ShieldCheck, Store, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AboutPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-14 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        <div className="space-y-4">
          <span className="px-3 py-1 rounded-full bg-blue-500/20 text-cyan-300 text-xs font-bold uppercase tracking-wider">
            Est. 2014 • Pune, Maharashtra
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold">
            About Nikam Enterprises
          </h1>
          <p className="text-slate-300 leading-relaxed">
            Founded in Pune, Nikam Enterprises has grown from a specialist computer hardware boutique into one of India's trusted destinations for authentic consumer electronics, creator workstations, flagship smartphones, and smart home tech.
          </p>
          <Link
            to="/products"
            className="inline-block px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 font-semibold text-sm transition"
          >
            Explore Our Catalog
          </Link>
        </div>
        <img
          src="https://images.unsplash.com/photo-1598550476439-6847785fcea6?auto=format&fit=crop&w=900&q=80"
          alt="Nikam Enterprises Electronics Studio"
          className="rounded-2xl w-full h-64 object-cover shadow-lg"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { icon: Store, title: 'Authorized Partner', desc: 'Direct brand partnerships with Apple, Sony, Samsung, Dell, ASUS, and Canon.' },
          { icon: ShieldCheck, title: 'Official Warranty', desc: 'Every device ships factory-sealed with valid GST invoice and brand warranty.' },
          { icon: Users, title: '50,000+ Happy Buyers', desc: 'Trusted by engineers, creators, students, and enterprises across India.' },
          { icon: Award, title: 'Expert Guidance', desc: 'Dedicated electronics specialists to help match hardware to your workflow.' },
        ].map((card) => (
          <div key={card.title} className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3">
            <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <card.icon className="w-5 h-5" />
            </div>
            <h3 className="font-extrabold text-slate-900">{card.title}</h3>
            <p className="text-sm text-slate-600 leading-relaxed">{card.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
