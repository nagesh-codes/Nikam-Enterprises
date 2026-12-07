import { useEffect, useState } from 'react';
import { Package, XCircle } from 'lucide-react';
import api from '../api/client';
import { useToast } from '../context/ToastContext';
import { formatDate, formatINR } from '../utils/format';

const STATUS_BADGES = {
  PENDING: 'bg-amber-100 text-amber-800',
  CONFIRMED: 'bg-blue-100 text-blue-800',
  SHIPPED: 'bg-indigo-100 text-indigo-800',
  DELIVERED: 'bg-emerald-100 text-emerald-800',
  CANCELLED: 'bg-red-100 text-red-700',
};

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();

  const fetchOrders = () => {
    setLoading(true);
    api
      .get('/orders/my')
      .then((res) => setOrders(res.data))
      .catch(() => setOrders([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleCancel = async (orderId) => {
    try {
      await api.put(`/orders/${orderId}/cancel`);
      showToast('Order cancelled and stock restored', 'info');
      fetchOrders();
    } catch (err) {
      showToast(err.response?.data?.message || 'Cannot cancel order', 'error');
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">My Orders</h1>

      {loading ? (
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-36 rounded-2xl bg-slate-200 animate-pulse" />
          ))}
        </div>
      ) : orders.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-3">
          <Package className="w-10 h-10 text-slate-400 mx-auto" />
          <p className="text-lg font-bold text-slate-900">No orders placed yet</p>
          <p className="text-sm text-slate-500">Your electronics orders will appear here.</p>
        </div>
      ) : (
        <div className="space-y-5">
          {orders.map((order) => (
            <div key={order.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
              <div className="bg-slate-50 px-5 py-3.5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 text-sm">
                <div className="flex flex-wrap items-center gap-4">
                  <div>
                    <span className="text-xs text-slate-500 block">Order #</span>
                    <span className="font-bold text-slate-900">{order.orderNumber}</span>
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 block">Date</span>
                    <span className="font-medium text-slate-700">{formatDate(order.createdAt)}</span>
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 block">Total</span>
                    <span className="font-extrabold text-slate-900">{formatINR(order.finalAmount)}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${STATUS_BADGES[order.status] || ''}`}>
                    {order.status}
                  </span>
                  {(order.status === 'PENDING' || order.status === 'CONFIRMED') && (
                    <button
                      onClick={() => handleCancel(order.id)}
                      className="flex items-center gap-1 text-xs font-semibold text-red-600 hover:underline"
                    >
                      <XCircle className="w-3.5 h-3.5" /> Cancel
                    </button>
                  )}
                </div>
              </div>

              <div className="p-5 space-y-3">
                {order.items?.map((item) => (
                  <div key={item.id} className="flex items-center gap-4">
                    <img
                      src={item.productImage}
                      alt={item.productName}
                      className="w-16 h-14 object-cover rounded-xl bg-slate-100"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-sm text-slate-900 truncate">{item.productName}</p>
                      <p className="text-xs text-slate-500">
                        Qty: {item.quantity} × {formatINR(item.unitPrice)}
                      </p>
                    </div>
                    <div className="font-bold text-sm text-slate-900">
                      {formatINR(item.lineTotal)}
                    </div>
                  </div>
                ))}

                <div className="pt-3 border-t border-slate-100 text-xs text-slate-500 flex flex-wrap justify-between gap-2">
                  <span>
                    Delivering to: {order.shippingName}, {order.shippingAddress}, {order.shippingCity} - {order.shippingPincode}
                  </span>
                  <span>Payment: {order.paymentMethod} ({order.paymentStatus})</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
