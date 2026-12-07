import { Link, useNavigate } from 'react-router-dom';
import { Trash2, ShoppingBag, ArrowRight, Tag } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { formatINR } from '../utils/format';

export default function CartPage() {
  const { items, subtotal, updateQuantity, removeFromCart } = useCart();
  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState('');
  const navigate = useNavigate();

  const applyPromo = (e) => {
    e.preventDefault();
    const code = promoCode.trim().toUpperCase();
    if (code === 'NIKAM10' || (code === 'TECH500' && subtotal >= 5000)) {
      setAppliedPromo(code);
    } else {
      setAppliedPromo('');
      alert('Invalid promo code or minimum order ₹5,000 not met for TECH500. Try NIKAM10!');
    }
  };

  const discount =
    appliedPromo === 'NIKAM10'
      ? Math.round(subtotal * 0.1)
      : appliedPromo === 'TECH500' && subtotal >= 5000
      ? 500
      : 0;

  const finalTotal = Math.max(0, subtotal - discount);

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-5">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <h1 className="text-2xl font-extrabold text-slate-900">Your Cart is Empty</h1>
        <p className="text-slate-500 text-sm">
          Explore our latest laptops, smartphones, and electronics deals.
        </p>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700"
        >
          Start Shopping <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-8">
        Shopping Cart ({items.reduce((s, i) => s + i.quantity, 0)} items)
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 flex flex-col sm:flex-row items-center gap-5"
            >
              <img
                src={item.product.imageUrl}
                alt={item.product.name}
                className="w-28 h-24 object-cover rounded-xl bg-slate-100 shrink-0"
              />
              <div className="flex-1 min-w-0 text-center sm:text-left">
                <p className="text-xs font-bold uppercase text-blue-600">{item.product.brand}</p>
                <Link
                  to={`/products/${item.product.id}`}
                  className="font-bold text-slate-900 hover:text-blue-600 block truncate"
                >
                  {item.product.name}
                </Link>
                <p className="text-sm font-semibold text-slate-700 mt-1">
                  {formatINR(item.product.price)} each
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center border border-slate-300 rounded-xl overflow-hidden">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="px-3 py-1.5 hover:bg-slate-100 font-bold"
                  >
                    -
                  </button>
                  <span className="px-3.5 py-1.5 text-sm font-bold">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="px-3 py-1.5 hover:bg-slate-100 font-bold"
                  >
                    +
                  </button>
                </div>

                <div className="w-24 text-right font-extrabold text-slate-900">
                  {formatINR(Number(item.product.price) * item.quantity)}
                </div>

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="p-2 text-slate-400 hover:text-red-600 transition"
                  aria-label="Remove item"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 h-fit space-y-5">
          <h2 className="text-lg font-extrabold text-slate-900">Order Summary</h2>

          <form onSubmit={applyPromo} className="flex gap-2">
            <div className="relative flex-1">
              <Tag className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                placeholder="Promo code (NIKAM10)"
                className="w-full pl-9 pr-3 py-2 text-sm rounded-xl border border-slate-300 uppercase"
              />
            </div>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800"
            >
              Apply
            </button>
          </form>

          <div className="space-y-2.5 text-sm border-t border-slate-100 pt-4">
            <div className="flex justify-between text-slate-600">
              <span>Subtotal</span>
              <span className="font-semibold text-slate-900">{formatINR(subtotal)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-emerald-600 font-semibold">
                <span>Promo ({appliedPromo})</span>
                <span>-{formatINR(discount)}</span>
              </div>
            )}
            <div className="flex justify-between text-slate-600">
              <span>Express Shipping</span>
              <span className="text-emerald-600 font-semibold">FREE</span>
            </div>
            <div className="flex justify-between text-base font-extrabold text-slate-900 border-t border-slate-100 pt-3">
              <span>Total</span>
              <span>{formatINR(finalTotal)}</span>
            </div>
          </div>

          <button
            onClick={() => navigate('/checkout', { state: { promoCode: appliedPromo } })}
            className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold flex items-center justify-center gap-2 transition shadow-md"
          >
            Proceed to Checkout <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
