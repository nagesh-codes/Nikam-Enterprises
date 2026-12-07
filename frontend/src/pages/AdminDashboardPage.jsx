import { useEffect, useState } from 'react';
import {
  IndianRupee,
  Package,
  ShoppingBag,
  Users,
  Plus,
  Pencil,
  Trash2,
  X,
  MessageSquare,
} from 'lucide-react';
import api from '../api/client';
import { useToast } from '../context/ToastContext';
import { formatDate, formatINR } from '../utils/format';

const EMPTY_PRODUCT = {
  name: '',
  brand: '',
  description: '',
  price: '',
  mrp: '',
  stock: 10,
  imageUrl: '',
  specs: '',
  featured: false,
  warrantyMonths: 12,
  categoryId: '',
};

export default function AdminDashboardPage() {
  const { showToast } = useToast();
  const [tab, setTab] = useState('products');
  const [stats, setStats] = useState({});
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [orders, setOrders] = useState([]);
  const [messages, setMessages] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_PRODUCT);

  const loadAll = async () => {
    try {
      const [statsRes, prodRes, catRes, ordRes, msgRes] = await Promise.all([
        api.get('/admin/stats'),
        api.get('/products?size=50'),
        api.get('/categories'),
        api.get('/admin/orders'),
        api.get('/admin/messages'),
      ]);
      setStats(statsRes.data);
      setProducts(prodRes.data.content || []);
      setCategories(catRes.data);
      setOrders(ordRes.data);
      setMessages(msgRes.data);
    } catch {
      showToast('Failed to load admin data', 'error');
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  const openCreateModal = () => {
    setEditingId(null);
    setForm({ ...EMPTY_PRODUCT, categoryId: categories[0]?.id || '' });
    setModalOpen(true);
  };

  const openEditModal = (prod) => {
    setEditingId(prod.id);
    setForm({
      name: prod.name,
      brand: prod.brand,
      description: prod.description,
      price: prod.price,
      mrp: prod.mrp,
      stock: prod.stock,
      imageUrl: prod.imageUrl,
      specs: prod.specs || '',
      featured: Boolean(prod.featured),
      warrantyMonths: prod.warrantyMonths || 12,
      categoryId: prod.category?.id || '',
    });
    setModalOpen(true);
  };

  const handleSaveProduct = async (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      price: Number(form.price),
      mrp: Number(form.mrp),
      stock: Number(form.stock),
      warrantyMonths: Number(form.warrantyMonths),
      categoryId: Number(form.categoryId),
    };
    try {
      if (editingId) {
        await api.put(`/products/${editingId}`, payload);
        showToast('Product updated');
      } else {
        await api.post('/products', payload);
        showToast('Product created');
      }
      setModalOpen(false);
      loadAll();
    } catch (err) {
      showToast(err.response?.data?.message || 'Save failed', 'error');
    }
  };

  const handleDeleteProduct = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    try {
      await api.delete(`/products/${id}`);
      showToast('Product deleted', 'info');
      loadAll();
    } catch {
      showToast('Failed to delete product (it may be linked to an order)', 'error');
    }
  };

  const handleOrderStatus = async (orderId, status) => {
    try {
      await api.put(`/admin/orders/${orderId}/status`, { status });
      showToast(`Order updated to ${status}`);
      loadAll();
    } catch {
      showToast('Failed to update order status', 'error');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Admin Control Center
          </h1>
          <p className="text-sm text-slate-500">Manage Nikam Enterprises inventory, orders, and inquiries</p>
        </div>
        <button
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold shadow-sm"
        >
          <Plus className="w-4 h-4" /> Add New Product
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {[
          { label: 'Total Revenue', val: formatINR(stats.totalRevenue || 0), icon: IndianRupee, color: 'text-emerald-600 bg-emerald-50' },
          { label: 'Total Orders', val: stats.totalOrders ?? 0, icon: ShoppingBag, color: 'text-blue-600 bg-blue-50' },
          { label: 'Catalog Products', val: stats.totalProducts ?? 0, icon: Package, color: 'text-indigo-600 bg-indigo-50' },
          { label: 'Registered Users', val: stats.totalUsers ?? 0, icon: Users, color: 'text-amber-600 bg-amber-50' },
        ].map((kpi) => (
          <div key={kpi.label} className="bg-white rounded-2xl border border-slate-200 p-5 flex items-center gap-4">
            <div className={`p-3 rounded-xl ${kpi.color}`}>
              <kpi.icon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500">{kpi.label}</p>
              <p className="text-2xl font-extrabold text-slate-900">{kpi.val}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-slate-200">
        {[
          { id: 'products', label: `Products (${products.length})` },
          { id: 'orders', label: `Orders (${orders.length})` },
          { id: 'messages', label: `Inquiries (${messages.length})` },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`px-4 py-2.5 text-sm font-bold border-b-2 transition ${
              tab === t.id
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {tab === 'products' && (
        <div className="bg-white rounded-2xl border border-slate-200 overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500 border-b border-slate-200">
              <tr>
                <th className="px-4 py-3">Product</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Price</th>
                <th className="px-4 py-3">Stock</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {products.map((prod) => (
                <tr key={prod.id} className="hover:bg-slate-50/70">
                  <td className="px-4 py-3 flex items-center gap-3">
                    <img src={prod.imageUrl} alt={prod.name} className="w-11 h-10 rounded-lg object-cover bg-slate-100" />
                    <div>
                      <p className="font-bold text-slate-900">{prod.name}</p>
                      <p className="text-xs text-slate-500">{prod.brand}</p>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-slate-600">{prod.category?.name}</td>
                  <td className="px-4 py-3 font-bold text-slate-900">{formatINR(prod.price)}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                      prod.stock > 5 ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-800'
                    }`}>
                      {prod.stock} units
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right space-x-2">
                    <button
                      onClick={() => openEditModal(prod)}
                      className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:text-blue-600"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteProduct(prod.id)}
                      className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:text-red-600"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'orders' && (
        <div className="bg-white rounded-2xl border border-slate-200 overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500 border-b border-slate-200">
              <tr>
                <th className="px-4 py-3">Order #</th>
                <th className="px-4 py-3">Customer</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Total</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {orders.map((ord) => (
                <tr key={ord.id}>
                  <td className="px-4 py-3 font-bold text-slate-900">{ord.orderNumber}</td>
                  <td className="px-4 py-3">
                    <p className="font-semibold text-slate-800">{ord.shippingName}</p>
                    <p className="text-xs text-slate-500">{ord.shippingCity}</p>
                  </td>
                  <td className="px-4 py-3 text-slate-600">{formatDate(ord.createdAt)}</td>
                  <td className="px-4 py-3 font-bold">{formatINR(ord.finalAmount)}</td>
                  <td className="px-4 py-3">
                    <select
                      value={ord.status}
                      onChange={(e) => handleOrderStatus(ord.id, e.target.value)}
                      className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-bold bg-white"
                    >
                      {['PENDING', 'CONFIRMED', 'SHIPPED', 'DELIVERED', 'CANCELLED'].map((st) => (
                        <option key={st} value={st}>{st}</option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'messages' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {messages.length === 0 ? (
            <div className="md:col-span-2 bg-white rounded-2xl border border-slate-200 p-10 text-center text-slate-500">
              No customer inquiries yet.
            </div>
          ) : (
            messages.map((m) => (
              <div key={m.id} className="bg-white rounded-2xl border border-slate-200 p-5 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900 flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-blue-600" /> {m.subject}
                  </span>
                  <span className="text-xs text-slate-400">{formatDate(m.createdAt)}</span>
                </div>
                <p className="text-sm text-slate-600">{m.message}</p>
                <p className="text-xs text-slate-500 pt-2 border-t border-slate-100">
                  From: <strong>{m.name}</strong> ({m.email}) {m.phone ? `• ${m.phone}` : ''}
                </p>
              </div>
            ))
          )}
        </div>
      )}

      {/* Product Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-extrabold text-slate-900">
                {editingId ? 'Edit Product' : 'Add New Product'}
              </h2>
              <button onClick={() => setModalOpen(false)} className="p-1.5 rounded-lg hover:bg-slate-100">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-600 mb-1">Product Name</label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-300"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Brand</label>
                <input
                  required
                  value={form.brand}
                  onChange={(e) => setForm({ ...form, brand: e.target.value })}
                  className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-300"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Category</label>
                <select
                  required
                  value={form.categoryId}
                  onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
                  className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-300 bg-white"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Selling Price (₹)</label>
                <input
                  type="number"
                  required
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                  className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-300"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">MRP (₹)</label>
                <input
                  type="number"
                  required
                  value={form.mrp}
                  onChange={(e) => setForm({ ...form, mrp: e.target.value })}
                  className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-300"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Stock</label>
                <input
                  type="number"
                  required
                  value={form.stock}
                  onChange={(e) => setForm({ ...form, stock: e.target.value })}
                  className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-300"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Warranty (Months)</label>
                <input
                  type="number"
                  value={form.warrantyMonths}
                  onChange={(e) => setForm({ ...form, warrantyMonths: e.target.value })}
                  className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-300"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-600 mb-1">Image URL</label>
                <input
                  required
                  value={form.imageUrl}
                  onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-300"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-600 mb-1">Description</label>
                <textarea
                  rows={3}
                  required
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-300"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Specifications (one "Key: Value" per line)
                </label>
                <textarea
                  rows={3}
                  value={form.specs}
                  onChange={(e) => setForm({ ...form, specs: e.target.value })}
                  placeholder="Processor: M3 Pro&#10;RAM: 18GB"
                  className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-300"
                />
              </div>

              <label className="sm:col-span-2 flex items-center gap-2 text-sm font-medium text-slate-700">
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                />
                Show in Featured Flagship Tech on Home Page
              </label>

              <div className="sm:col-span-2 flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-300 text-sm font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700"
                >
                  {editingId ? 'Save Changes' : 'Create Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
