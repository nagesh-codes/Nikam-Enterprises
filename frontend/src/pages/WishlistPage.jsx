import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Trash2 } from 'lucide-react';
import api from '../api/client';
import { useCart } from '../context/CartContext';
import { formatINR } from '../utils/format';

export default function WishlistPage() {
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart, toggleWishlist } = useCart();

  const loadWishlist = () => {
    setLoading(true);
    api
      .get('/wishlist')
      .then((res) => setWishlist(res.data))
      .catch(() => setWishlist([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadWishlist();
  }, []);

  const handleRemove = async (productId) => {
    await toggleWishlist(productId);
    setWishlist((prev) => prev.filter((w) => w.product.id !== productId));
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Saved Wishlist</h1>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-64 rounded-2xl bg-slate-200 animate-pulse" />
          ))}
        </div>
      ) : wishlist.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-4">
          <Heart className="w-10 h-10 text-rose-400 mx-auto" />
          <p className="text-lg font-bold text-slate-900">Your wishlist is empty</p>
          <Link
            to="/products"
            className="inline-block px-5 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold"
          >
            Explore Products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {wishlist.map(({ id, product }) => (
            <div key={id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col">
              <Link to={`/products/${product.id}`} className="aspect-[4/3] bg-slate-100 block">
                <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
              </Link>
              <div className="p-4 flex-1 flex flex-col">
                <p className="text-xs font-bold text-blue-600 uppercase">{product.brand}</p>
                <Link to={`/products/${product.id}`} className="font-bold text-slate-900 mt-0.5 line-clamp-2">
                  {product.name}
                </Link>
                <p className="text-lg font-extrabold text-slate-900 mt-2">{formatINR(product.price)}</p>

                <div className="mt-auto pt-4 flex gap-2">
                  <button
                    onClick={() => addToCart(product, 1)}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700"
                  >
                    <ShoppingCart className="w-3.5 h-3.5" /> Move to Cart
                  </button>
                  <button
                    onClick={() => handleRemove(product.id)}
                    className="p-2 rounded-xl border border-slate-200 text-slate-500 hover:text-red-600"
                    aria-label="Remove from wishlist"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
