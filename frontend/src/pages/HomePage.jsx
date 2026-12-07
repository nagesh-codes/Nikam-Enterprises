import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, ShieldCheck, Truck, Headphones, Award } from 'lucide-react';
import api from '../api/client';
import ProductCard from '../components/ProductCard';

export default function HomePage() {
  const [categories, setCategories] = useState([]);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get('/categories'),
      api.get('/products?featured=true&size=8'),
    ])
      .then(([catRes, prodRes]) => {
        setCategories(catRes.data);
        setFeaturedProducts(prodRes.data.content || []);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="relative bg-slate-950 text-white overflow-hidden">
        <div
          className="absolute inset-0 opacity-30 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=1400&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-blue-950/60" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/20 border border-blue-400/30 text-cyan-300 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              Flagship 2026 Tech Collection Live Now
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
              Next-Gen Electronics at{' '}
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Nikam Enterprises
              </span>
            </h1>
            <p className="text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed">
              Discover genuine Apple, Sony, Samsung, ASUS, and Canon flagship gadgets with official manufacturer warranty, instant GST billing, and express pan-India shipping.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold shadow-lg shadow-blue-600/30 transition"
              >
                Shop All Electronics <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/products?category=laptops"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold border border-white/15 backdrop-blur-xs transition"
              >
                Explore Laptops
              </Link>
            </div>
          </div>

          {/* Hero Spotlight Card */}
          <div className="hidden lg:grid grid-cols-2 gap-4">
            <Link
              to="/products?category=smartphones"
              className="group rounded-2xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-sm p-3 hover:border-cyan-400/50 transition"
            >
              <img
                src="https://images.unsplash.com/photo-1702184117235-56002cb13663?auto=format&fit=crop&w=600&q=80"
                alt="Flagship Smartphones"
                className="w-full h-44 object-cover rounded-xl mb-3 group-hover:scale-105 transition duration-500"
              />
              <p className="font-bold text-sm">5G Flagship Smartphones</p>
              <p className="text-xs text-slate-400">iPhone 15 Pro & Galaxy S24 Ultra</p>
            </Link>
            <Link
              to="/products?category=audio"
              className="group rounded-2xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-sm p-3 mt-8 hover:border-cyan-400/50 transition"
            >
              <img
                src="https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=600&q=80"
                alt="Studio Audio"
                className="w-full h-44 object-cover rounded-xl mb-3 group-hover:scale-105 transition duration-500"
              />
              <p className="font-bold text-sm">Studio & ANC Audio</p>
              <p className="text-xs text-slate-400">Sony XM5, AirPods Pro & JBL</p>
            </Link>
          </div>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 bg-white rounded-2xl shadow-lg border border-slate-200 p-5">
          {[
            { icon: ShieldCheck, title: 'Authorized Dealer', sub: '100% Sealed & Genuine' },
            { icon: Truck, title: 'Fast Insured Delivery', sub: 'Free above ₹2,999' },
            { icon: Headphones, title: 'Expert Tech Support', sub: '7 Days a Week' },
            { icon: Award, title: 'Easy GST Invoicing', sub: 'Business & Personal' },
          ].map((item) => (
            <div key={item.title} className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600 shrink-0">
                <item.icon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900">{item.title}</p>
                <p className="text-xs text-slate-500">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Shop by Category */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Shop by Category
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Curated electronics across every workspace and lifestyle
            </p>
          </div>
          <Link to="/products" className="text-sm font-semibold text-blue-600 hover:underline flex items-center gap-1">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/products?category=${cat.slug}`}
              className="group relative rounded-2xl overflow-hidden bg-slate-900 aspect-[4/3] shadow-sm"
            >
              <img
                src={cat.imageUrl}
                alt={cat.name}
                loading="lazy"
                className="w-full h-full object-cover opacity-75 group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent" />
              <div className="absolute bottom-3 left-3.5 right-3.5 text-white">
                <h3 className="font-bold text-sm sm:text-base">{cat.name}</h3>
                <p className="text-[11px] text-slate-300 line-clamp-1">{cat.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Deals */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Featured Flagship Tech
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Top-rated gadgets handpicked by Nikam Enterprises specialists
            </p>
          </div>
          <Link to="/products" className="text-sm font-semibold text-blue-600 hover:underline flex items-center gap-1">
            Browse Catalog <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-80 rounded-2xl bg-slate-200 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* Promo Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-700 to-slate-900 text-white p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
          <div className="space-y-3 max-w-xl">
            <span className="inline-block px-3 py-1 rounded-full bg-white/15 text-xs font-bold uppercase tracking-wider">
              Limited Time Store Offer
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold">
              Save Extra 10% With Code <span className="text-cyan-300">NIKAM10</span>
            </h3>
            <p className="text-sm sm:text-base text-blue-100">
              Apply coupon code <strong>NIKAM10</strong> at checkout for 10% off your entire order, or <strong>TECH500</strong> for ₹500 instant discount above ₹5,000.
            </p>
          </div>
          <Link
            to="/products"
            className="shrink-0 px-7 py-3.5 rounded-xl bg-white text-slate-900 font-bold hover:bg-slate-100 transition shadow-md"
          >
            Claim Offer Now
          </Link>
        </div>
      </section>
    </div>
  );
}
