import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Package, ShoppingBag, Users, IndianRupee, ArrowRight } from "lucide-react";
import api from "../../api/axios";
import Loader from "../../components/Loader";

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([api.get("/products?limit=1"), api.get("/orders/all")]).then(([prodRes, orderRes]) => {
      const orders = orderRes.data.orders;
      const revenue = orders.reduce((acc, o) => acc + (o.totalPrice || 0), 0);
      const uniqueUsers = new Set(orders.map((o) => o.userId?._id)).size;
      setStats({
        totalProducts: prodRes.data.total,
        totalOrders: orders.length,
        revenue,
        customers: uniqueUsers,
        recentOrders: orders.slice(0, 5),
      });
      setLoading(false);
    });
  }, []);

  if (loading) return <Loader full />;

  const cards = [
    { label: "Total Products", value: stats.totalProducts, icon: Package, color: "bg-coral" },
    { label: "Total Orders", value: stats.totalOrders, icon: ShoppingBag, color: "bg-gold" },
    { label: "Revenue", value: `₹${stats.revenue.toLocaleString("en-IN")}`, icon: IndianRupee, color: "bg-midnight-400" },
    { label: "Customers", value: stats.customers, icon: Users, color: "bg-green-500" },
  ];

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-midnight-900">Dashboard</h1>
      <p className="mt-1 text-sm text-midnight-400">Welcome back, here's what's happening with Velora today.</p>

      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {cards.map((c) => (
          <div key={c.label} className="card-surface p-5">
            <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${c.color} text-white`}>
              <c.icon size={20} />
            </div>
            <p className="mt-3 font-display text-2xl font-bold text-midnight-900">{c.value}</p>
            <p className="text-xs text-midnight-400">{c.label}</p>
          </div>
        ))}
      </div>

      <div className="card-surface mt-8 p-6">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-display text-lg font-bold text-midnight-900">Recent Orders</h3>
          <Link to="/admin/orders" className="flex items-center gap-1 text-sm font-semibold text-coral hover:underline">
            View all <ArrowRight size={14} />
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-black/5 text-xs uppercase text-midnight-300">
                <th className="pb-3">Order ID</th>
                <th className="pb-3">Customer</th>
                <th className="pb-3">Status</th>
                <th className="pb-3 text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
              {stats.recentOrders.map((o) => (
                <tr key={o._id} className="border-b border-black/5 last:border-0">
                  <td className="py-3 font-medium text-midnight-700">#{o._id.slice(-8).toUpperCase()}</td>
                  <td className="py-3 text-midnight-500">{o.userId?.name || "—"}</td>
                  <td className="py-3">
                    <span className="rounded-full bg-midnight-50 px-2.5 py-1 text-xs font-semibold text-midnight-600">
                      {o.status}
                    </span>
                  </td>
                  <td className="py-3 text-right font-semibold text-midnight-900">₹{o.totalPrice?.toLocaleString("en-IN")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
