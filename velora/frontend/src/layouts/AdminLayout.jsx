import { NavLink, Outlet } from "react-router-dom";
import { LayoutDashboard, Package, PlusCircle, ShoppingBag, ArrowLeft } from "lucide-react";

const links = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/admin/products", label: "Products", icon: Package },
  { to: "/admin/products/new", label: "Add Product", icon: PlusCircle },
  { to: "/admin/orders", label: "Orders", icon: ShoppingBag },
];

export default function AdminLayout() {
  return (
    <div className="flex min-h-screen bg-midnight-50/40">
      <aside className="hidden w-64 shrink-0 flex-col bg-midnight-900 px-4 py-6 text-white md:flex">
        <span className="px-2 font-display text-xl font-bold">
          Velora<span className="text-coral">.</span> <span className="text-sm font-normal text-white/50">Admin</span>
        </span>
        <nav className="mt-8 flex flex-1 flex-col gap-1">
          {links.map((l) => (
            <NavLink
              key = {l.to}
              to = {l.to}
              end = {l.end}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                  isActive ? "bg-coral text-white" : "text-white/60 hover:bg-white/5 hover:text-white"
                }`
              }
            >
              <l.icon size={18} />
              {l.label}
            </NavLink>
          ))}
        </nav>
        <NavLink to="/" className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm text-white/50 hover:text-white">
          <ArrowLeft size={16} /> Back to store
        </NavLink>
      </aside>

      <div className="flex-1">
        <div className="container-px mx-auto py-8">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
