import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  Star,
  ShieldCheck,
  Truck,
  ShoppingCart,
  Heart,
  Check,
  ArrowLeft,
  Zap,
} from 'lucide-react';
import api from '../api/client';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { calcDiscountPercent, formatDate, formatINR } from '../utils/format';

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, wishlistIds } = useCart();
  const { isAuthenticated } = useAuth();
  const { showToast } = useToast();

  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    Promise.all([api.get(`/products/${id}`), api.get(`/products/${id}/reviews`)])
      .then(([prodRes, revRes]) => {
        setProduct(prodRes.data);
        setReviews(revRes.data);
      })
      .catch(() => setProduct(null))
      .finally(() => setLoading(false));
  }, [id]);

  const handleBuyNow = async () => {
    await addToCart(product, quantity);
    navigate('/checkout');
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    setSubmittingReview(true);
    try {
      const res = await api.post(`/products/${id}/reviews`, { rating, comment });
      setReviews((prev) => [res.data, ...prev]);
      setComment('');
      const refreshed = await api.get(`/products/${id}`);
      setProduct(refreshed.data);
      showToast('Review submitted! Thank you.');
    } catch (err) {
      showToast(err.response?.data?.message || 'Could not submit review', 'error');
    } finally {
      setSubmittingReview(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="h-96 rounded-3xl bg-slate-200 animate-pulse" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="text-2xl font-bold">Product Not Found</h1>
        <Link to="/products" className="inline-block px-5 py-2.5 rounded-xl bg-blue-600 text-white font-semibold">
          Back to Catalog
        </Link>
      </div>
    );
  }

  const discount = calcDiscountPercent(product.price, product.mrp);
  const inWishlist = wishlistIds.includes(product.id);
  const specsList = (product.specs || '')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      <Link
        to="/products"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-blue-600"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Electronics
      </Link>

      {/* Main Product Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs">
        <div className="rounded-2xl overflow-hidden bg-slate-100 aspect-[4/3]">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="space-y-5 flex flex-col">
          <div className="flex items-center justify-between">
            <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider">
              {product.brand} • {product.category?.name}
            </span>
            <span className="flex items-center gap-1.5 text-sm font-semibold text-amber-600">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              {Number(product.rating).toFixed(1)} ({product.reviewCount} reviews)
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            {product.name}
          </h1>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            {product.description}
          </p>

          {/* Price */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-baseline gap-3 flex-wrap">
            <span className="text-3xl font-extrabold text-slate-900">
              {formatINR(product.price)}
            </span>
            {Number(product.mrp) > Number(product.price) && (
              <>
                <span className="text-base text-slate-400 line-through">
                  {formatINR(product.mrp)}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold">
                  Save {discount}%
                </span>
              </>
            )}
            <span className="text-xs text-slate-500 ml-auto">Inclusive of all taxes</span>
          </div>

          {/* Availability & Warranty */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            <div className="flex items-center gap-2 text-slate-700">
              <Check className={`w-4 h-4 ${product.stock > 0 ? 'text-emerald-600' : 'text-red-500'}`} />
              {product.stock > 0 ? (
                <span>In Stock ({product.stock} units available)</span>
              ) : (
                <span className="text-red-600 font-semibold">Out of Stock</span>
              )}
            </div>
            <div className="flex items-center gap-2 text-slate-700">
              <ShieldCheck className="w-4 h-4 text-blue-600" />
              <span>{product.warrantyMonths} Months Brand Warranty</span>
            </div>
            <div className="flex items-center gap-2 text-slate-700 sm:col-span-2">
              <Truck className="w-4 h-4 text-indigo-600" />
              <span>Free insured express delivery across India</span>
            </div>
          </div>

          {/* Actions */}
          <div className="pt-4 mt-auto flex flex-wrap items-center gap-3">
            <div className="flex items-center border border-slate-300 rounded-xl overflow-hidden">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="px-3.5 py-2.5 text-slate-700 hover:bg-slate-100 font-bold"
              >
                -
              </button>
              <span className="px-4 py-2.5 text-sm font-bold">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => Math.min(product.stock || 1, q + 1))}
                className="px-3.5 py-2.5 text-slate-700 hover:bg-slate-100 font-bold"
              >
                +
              </button>
            </div>

            <button
              onClick={() => addToCart(product, quantity)}
              disabled={product.stock <= 0}
              className="flex-1 min-w-[150px] flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white font-semibold transition"
            >
              <ShoppingCart className="w-4 h-4" /> Add to Cart
            </button>

            <button
              onClick={handleBuyNow}
              disabled={product.stock <= 0}
              className="flex-1 min-w-[140px] flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:bg-slate-300 text-white font-semibold transition"
            >
              <Zap className="w-4 h-4" /> Buy Now
            </button>

            <button
              onClick={() => toggleWishlist(product.id)}
              aria-label="Wishlist"
              className={`p-3 rounded-xl border transition ${
                inWishlist
                  ? 'bg-rose-50 border-rose-300 text-rose-600'
                  : 'border-slate-300 text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Heart className={`w-5 h-5 ${inWishlist ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>
      </div>

      {/* Specifications & Reviews */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Specs */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-6 h-fit">
          <h2 className="text-lg font-extrabold text-slate-900 mb-4">Technical Specifications</h2>
          {specsList.length === 0 ? (
            <p className="text-sm text-slate-500">Standard manufacturer specifications apply.</p>
          ) : (
            <dl className="divide-y divide-slate-100">
              {specsList.map((line, idx) => {
                const [label, ...rest] = line.split(':');
                const val = rest.join(':').trim();
                return (
                  <div key={idx} className="py-2.5 flex justify-between gap-4 text-sm">
                    <dt className="font-semibold text-slate-600">{label}</dt>
                    <dd className="text-slate-900 text-right">{val || '-'}</dd>
                  </div>
                );
              })}
            </dl>
          )}
        </div>

        {/* Reviews */}
        <div className="lg:col-span-3 bg-white rounded-2xl border border-slate-200 p-6 space-y-6">
          <h2 className="text-lg font-extrabold text-slate-900">
            Customer Reviews ({reviews.length})
          </h2>

          <form onSubmit={handleReviewSubmit} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-700">Write a Review</span>
              <select
                value={rating}
                onChange={(e) => setRating(Number(e.target.value))}
                className="px-3 py-1 text-sm rounded-lg border border-slate-300 bg-white"
              >
                {[5, 4, 3, 2, 1].map((n) => (
                  <option key={n} value={n}>
                    {n} Stars
                  </option>
                ))}
              </select>
            </div>
            <textarea
              rows={3}
              required
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder={
                isAuthenticated
                  ? 'Share your experience with this product...'
                  : 'Sign in to post a review...'
              }
              className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="submit"
              disabled={submittingReview}
              className="px-4 py-2 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 disabled:opacity-60"
            >
              {isAuthenticated ? (submittingReview ? 'Posting...' : 'Post Review') : 'Sign In to Review'}
            </button>
          </form>

          <div className="space-y-4">
            {reviews.length === 0 ? (
              <p className="text-sm text-slate-500">No reviews yet. Be the first to review!</p>
            ) : (
              reviews.map((rev) => (
                <div key={rev.id} className="border-b border-slate-100 pb-4 last:border-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-sm text-slate-900">
                      {rev.user?.fullName || 'Verified Buyer'}
                    </span>
                    <span className="text-xs text-slate-400">{formatDate(rev.createdAt)}</span>
                  </div>
                  <div className="flex items-center gap-0.5 mb-1.5">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-sm text-slate-600">{rev.comment}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
