import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import api from '../api/client';
import { useAuth } from './AuthContext';
import { useToast } from './ToastContext';

const CartContext = createContext(null);
const GUEST_CART_KEY = 'ne_guest_cart';

export function CartProvider({ children }) {
  const { isAuthenticated } = useAuth();
  const { showToast } = useToast();
  const [items, setItems] = useState([]);
  const [wishlistIds, setWishlistIds] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadGuestCart = () => {
    try {
      return JSON.parse(localStorage.getItem(GUEST_CART_KEY) || '[]');
    } catch {
      return [];
    }
  };

  const saveGuestCart = (next) => {
    localStorage.setItem(GUEST_CART_KEY, JSON.stringify(next));
    setItems(next);
  };

  const syncAfterLogin = useCallback(async () => {
    setLoading(true);
    try {
      const guestItems = loadGuestCart();
      if (guestItems.length > 0) {
        const mergePayload = guestItems.map((i) => ({
          productId: i.product.id,
          quantity: i.quantity,
        }));
        const res = await api.post('/cart/merge', mergePayload);
        localStorage.removeItem(GUEST_CART_KEY);
        setItems(res.data);
      } else {
        const res = await api.get('/cart');
        setItems(res.data);
      }

      const wishRes = await api.get('/wishlist');
      setWishlistIds(wishRes.data.map((w) => w.product.id));
    } catch {
      // ignore if token invalid
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      syncAfterLogin();
    } else {
      setItems(loadGuestCart());
      setWishlistIds([]);
    }
  }, [isAuthenticated, syncAfterLogin]);

  const addToCart = async (product, quantity = 1) => {
    if (product.stock <= 0) {
      showToast('This product is out of stock', 'error');
      return;
    }
    if (isAuthenticated) {
      try {
        const res = await api.post('/cart', { productId: product.id, quantity });
        setItems(res.data);
        showToast(`${product.name} added to cart`);
      } catch (err) {
        showToast(err.response?.data?.message || 'Failed to add to cart', 'error');
      }
    } else {
      const current = loadGuestCart();
      const idx = current.findIndex((i) => i.product.id === product.id);
      if (idx >= 0) {
        current[idx].quantity = Math.min(product.stock, current[idx].quantity + quantity);
      } else {
        current.push({ id: `guest-${product.id}`, product, quantity });
      }
      saveGuestCart([...current]);
      showToast(`${product.name} added to cart`);
    }
  };

  const updateQuantity = async (itemId, quantity) => {
    if (isAuthenticated) {
      try {
        const res = await api.put(`/cart/${itemId}`, { quantity });
        setItems(res.data);
      } catch (err) {
        showToast(err.response?.data?.message || 'Failed to update cart', 'error');
      }
    } else {
      const current = loadGuestCart();
      const updated =
        quantity <= 0
          ? current.filter((i) => i.id !== itemId)
          : current.map((i) =>
              i.id === itemId ? { ...i, quantity: Math.min(i.product.stock, quantity) } : i
            );
      saveGuestCart(updated);
    }
  };

  const removeFromCart = async (itemId) => {
    if (isAuthenticated) {
      try {
        const res = await api.delete(`/cart/${itemId}`);
        setItems(res.data);
        showToast('Item removed from cart', 'info');
      } catch {
        showToast('Failed to remove item', 'error');
      }
    } else {
      saveGuestCart(loadGuestCart().filter((i) => i.id !== itemId));
      showToast('Item removed from cart', 'info');
    }
  };

  const clearCart = async () => {
    if (isAuthenticated) {
      try {
        await api.delete('/cart/clear');
        setItems([]);
      } catch {
        setItems([]);
      }
    } else {
      localStorage.removeItem(GUEST_CART_KEY);
      setItems([]);
    }
  };

  const toggleWishlist = async (productId) => {
    if (!isAuthenticated) {
      showToast('Please sign in to save items to your wishlist', 'info');
      return false;
    }
    try {
      if (wishlistIds.includes(productId)) {
        const res = await api.delete(`/wishlist/${productId}`);
        setWishlistIds(res.data.map((w) => w.product.id));
        showToast('Removed from wishlist', 'info');
      } else {
        const res = await api.post(`/wishlist/${productId}`);
        setWishlistIds(res.data.map((w) => w.product.id));
        showToast('Saved to wishlist');
      }
      return true;
    } catch {
      showToast('Failed to update wishlist', 'error');
      return false;
    }
  };

  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = items.reduce((sum, i) => sum + Number(i.product.price) * i.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        itemCount,
        subtotal,
        loading,
        wishlistIds,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        toggleWishlist,
        refreshCart: syncAfterLogin,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
