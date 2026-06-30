import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Package, ChevronRight } from "lucide-react";
import api from "../api/axios";
import Loader from "../components/Loader";

const statusColor = {
  Placed: "bg-blue-100 text-blue-700",
  Processing: "bg-amber-100 text-amber-700",
  Shipped: "bg-purple-100 text-purple-700",
  "Out for Delivery": "bg-indigo-100 text-indigo-700",
  Delivered: "bg-green-100 text-green-700",
  Cancelled: "bg-red-100 text-red-700",
};

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/orders/my").then((res) => setOrders(res.data.orders)).finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader full />;

  if (orders.length === 0) {
    return (
      <div className="container-px mx-auto flex min-h-[60vh] flex-col items-center justify-center text-center">
        <Package size={48} className="text-midnight-200" />
        <h2 className="mt-4 font-display text-xl font-bold text-midnight-900">No orders yet</h2>
        <Link to="/shop" className="btn-primary mt-5">Start Shopping</Link>
      </div>
    );
  }

  return (
    <div className="container-px mx-auto py-8">
      <h1 className="mb-6 font-display text-2xl font-bold text-midnight-900 sm:text-3xl">My Orders</h1>
      <div className="space-y-4">
        {orders.map((o) => (
          <div key={o._id} className="card-surface p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/5 pb-3">
              <div className="text-xs text-midnight-300">
                Order #{o._id.slice(-8).toUpperCase()} · {new Date(o.createdAt).toLocaleDateString()}
              </div>
              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusColor[o.status]}`}>
                {o.status}
              </span>
            </div>
            <div className="mt-3 flex items-center gap-3 overflow-x-auto">
              {o.items.slice(0, 4).map((it, i) => (
                <img key={i} src={it.image} alt={it.title} className="h-14 w-14 shrink-0 rounded-lg object-cover" />
              ))}
              {o.items.length > 4 && (
                <span className="text-xs text-midnight-300">+{o.items.length - 4} more</span>
              )}
            </div>
            <div className="mt-4 flex items-center justify-between">
              <span className="font-display font-bold text-midnight-900">
                ₹{o.totalPrice?.toLocaleString("en-IN")}
              </span>
              <span className="flex items-center gap-1 text-sm font-semibold text-coral">
                {o.paymentMethod} <ChevronRight size={14} />
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
