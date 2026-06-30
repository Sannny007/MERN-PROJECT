import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import api from "../../api/axios";
import Loader from "../../components/Loader";

const statuses = ["Placed", "Processing", "Shipped", "Out for Delivery", "Delivered", "Cancelled"];

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    api.get("/orders/all").then((res) => setOrders(res.data.orders)).finally(() => setLoading(false));
  };

  useEffect(load, []);

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/orders/${id}/status`, { status });
      setOrders((o) => o.map((ord) => (ord._id === id ? { ...ord, status } : ord)));
      toast.success("Order status updated");
    } catch {
      toast.error("Could not update status");
    }
  };

  if (loading) return <Loader full />;

  return (
    <div>
      <h1 className="mb-6 font-display text-2xl font-bold text-midnight-900">Orders</h1>
      <div className="card-surface overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-black/5 bg-midnight-50/50 text-xs uppercase text-midnight-300">
              <th className="px-4 py-3">Order ID</th>
              <th className="px-4 py-3">Customer</th>
              <th className="px-4 py-3">Items</th>
              <th className="px-4 py-3">Total</th>
              <th className="px-4 py-3">Payment</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o._id} className="border-b border-black/5 last:border-0">
                <td className="px-4 py-3 font-medium text-midnight-700">#{o._id.slice(-8).toUpperCase()}</td>
                <td className="px-4 py-3 text-midnight-500">{o.userId?.name || "—"}<br /><span className="text-xs text-midnight-300">{o.userId?.email}</span></td>
                <td className="px-4 py-3 text-midnight-500">{o.items.length} item(s)</td>
                <td className="px-4 py-3 font-semibold text-midnight-900">₹{o.totalPrice?.toLocaleString("en-IN")}</td>
                <td className="px-4 py-3 text-midnight-500">{o.paymentMethod}</td>
                <td className="px-4 py-3">
                  <select
                    value={o.status}
                    onChange={(e) => updateStatus(o._id, e.target.value)}
                    className="rounded-lg border border-midnight-100 px-2 py-1.5 text-xs font-semibold text-midnight-700 outline-none focus:border-coral"
                  >
                    {statuses.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {orders.length === 0 && <p className="py-10 text-center text-sm text-midnight-300">No orders yet.</p>}
      </div>
    </div>
  );
}
