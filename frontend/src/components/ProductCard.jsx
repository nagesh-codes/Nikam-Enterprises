import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Star, Shield } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { calcDiscountPercent, formatINR } from '../utils/format';

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, wishlistIds } = useCart();
  const discount = calcDiscountPercent(product.price, product.mrp);
  const inWishlist = wishlistIds.includes(product.id);

  return (
    <div className="group bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-xl hover:border-blue-200 transition-all duration-300 flex flex-col">
      {/* Image Area */}
      <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
        <Link to={`/products/${product.id}`} className="block w-full h-full">
          <img
            src={product.imageUrl}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </Link>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {discount > 0 && (
            <span className="px-2.5 py-0.5 rounded-full bg-rose-600 text-white text-[11px] font-bold shadow-xs">
              {discount}% OFF
            </span>
          )}
          {product.featured && (
            <span className="px-2.5 py-0.5 rounded-full bg-slate-900/85 text-white text-[11px] font-semibold backdrop-blur-xs">
              Featured
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={() => toggleWishlist(product.id)}
          aria-label="Toggle wishlist"
          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md shadow-sm transition ${
            inWishlist
              ? 'bg-rose-500 text-white'
              : 'bg-white/90 text-slate-600 hover:text-rose-500'
          }`}
        >
          <Heart className={`w-4 h-4 ${inWishlist ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Details */}
      <div className="p-4 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-1">
          <span className="font-semibold uppercase tracking-wider text-blue-600">
            {product.brand}
          </span>
          <span className="flex items-center gap-1 font-medium text-amber-600">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            {Number(product.rating).toFixed(1)}
            <span className="text-slate-400">({product.reviewCount})</span>
          </span>
        </div>

        <Link
          to={`/products/${product.id}`}
          className="font-bold text-slate-900 hover:text-blue-600 transition line-clamp-2 text-sm sm:text-base mb-1.5"
        >
          {product.name}
        </Link>

        <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-3">
          <Shield className="w-3.5 h-3.5 text-emerald-600" />
          <span>{product.warrantyMonths} Months Brand Warranty</span>
        </div>

        <div className="mt-auto pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
          <div>
            <div className="text-lg font-extrabold text-slate-900">
              {formatINR(product.price)}
            </div>
            {Number(product.mrp) > Number(product.price) && (
              <div className="text-xs text-slate-400 line-through">
                {formatINR(product.mrp)}
              </div>
            )}
          </div>

          <button
            onClick={() => addToCart(product, 1)}
            disabled={product.stock <= 0}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition ${
              product.stock > 0
                ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-xs active:scale-95'
                : 'bg-slate-200 text-slate-500 cursor-not-allowed'
            }`}
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            {product.stock > 0 ? 'Add' : 'Sold Out'}
          </button>
        </div>
      </div>
    </div>
  );
}
