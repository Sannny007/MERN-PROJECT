import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  ShoppingCart,
  Heart,
  User,
  Menu,
  X,
  Package,
  LogOut,
  LayoutDashboard,
} from "lucide-react";
import useAuthStore from "../store/authStore";
import useCartStore from "../store/cartStore";

const categories = ["Electronics", "Fashion", "Home & Kitchen", "Beauty"];

export default function Navbar() {
  const [query, setQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const profileRef = useRef(null);
  const navigate = useNavigate();

  const { user, logout, isAdmin } = useAuthStore();
  const cartCount = useCartStore((s) => s.count());
  const fetchCart = useCartStore((s) => s.fetchCart);

  useEffect(() => {
    if (user) fetchCart();
  }, [user]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onClick = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/shop?search=${encodeURIComponent(query)}`);
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-midnight-500/95 shadow-lg backdrop-blur-md" : "bg-midnight-500"
      }`}
    >
      <div className="container-px mx-auto flex h-16 items-center gap-4">
        {/* Logo */}
        <Link to="/" className="flex shrink-0 items-center gap-2">
          <span className="font-display text-2xl font-bold text-white">
            Velora<span className="text-coral">.</span>
          </span>
        </Link>

        {/* Search - desktop */}
        <form onSubmit={handleSearch} className="hidden flex-1 max-w-xl md:block">
          <div className="flex items-center overflow-hidden rounded-full bg-white">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              type="text"
              placeholder="Search for products, brands and more"
              className="w-full px-4 py-2.5 text-sm text-midnight-900 outline-none placeholder:text-midnight-300"
            />
            <button type="submit" className="px-4 text-midnight-500 hover:text-coral">
              <Search size={18} />
            </button>
          </div>
        </form>

        <div className="ml-auto flex items-center gap-1 sm:gap-2">
          {/* Wishlist */}
          <Link
            to="/wishlist"
            className="hidden items-center gap-1.5 rounded-full px-3 py-2 text-white/90 transition hover:bg-white/10 sm:flex"
          >
            <Heart size={19} />
            <span className="text-sm font-medium">Wishlist</span>
          </Link>

          {/* Cart */}
          <Link
            to="/cart"
            className="relative flex items-center gap-1.5 rounded-full px-3 py-2 text-white/90 transition hover:bg-white/10"
          >
            <ShoppingCart size={19} />
            <span className="hidden text-sm font-medium sm:inline">Cart</span>
            {cartCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-coral text-[10px] font-bold text-white">
                {cartCount > 9 ? "9+" : cartCount}
              </span>
            )}
          </Link>

          {/* Profile */}
          {user ? (
            <div className="relative" ref={profileRef}>
              <button
                onClick={() => setProfileOpen((p) => !p)}
                className="flex items-center gap-2 rounded-full px-3 py-2 text-white/90 transition hover:bg-white/10"
              >
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-coral text-xs font-bold text-white">
                  {user.name?.[0]?.toUpperCase()}
                </div>
                <span className="hidden text-sm font-medium md:inline">{user.name?.split(" ")[0]}</span>
              </button>
              <AnimatePresence>
                {profileOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="absolute right-0 mt-2 w-52 overflow-hidden rounded-xl border border-black/5 bg-white py-1.5 shadow-card"
                  >
                    <Link
                      onClick={() => setProfileOpen(false)}
                      to="/orders"
                      className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-midnight-700 hover:bg-midnight-50"
                    >
                      <Package size={16} /> My Orders
                    </Link>
                    {isAdmin() && (
                      <Link
                        onClick={() => setProfileOpen(false)}
                        to="/admin"
                        className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-midnight-700 hover:bg-midnight-50"
                      >
                        <LayoutDashboard size={16} /> Admin Dashboard
                      </Link>
                    )}
                    <button
                      onClick={() => {
                        logout();
                        setProfileOpen(false);
                        navigate("/");
                      }}
                      className="flex w-full items-center gap-2.5 px-4 py-2.5 text-left text-sm text-coral hover:bg-midnight-50"
                    >
                      <LogOut size={16} /> Logout
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <Link to="/login" className="flex items-center gap-1.5 rounded-full px-3 py-2 text-white/90 transition hover:bg-white/10">
              <User size={19} />
              <span className="hidden text-sm font-medium sm:inline">Login</span>
            </Link>
          )}

          <button
            onClick={() => setMobileOpen((o) => !o)}
            className="rounded-full p-2 text-white/90 hover:bg-white/10 md:hidden"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* category strip - desktop */}
      <div className="hidden border-t border-white/10 bg-midnight-600 md:block">
        <div className="container-px mx-auto flex h-11 items-center gap-7 text-sm">
          {categories.map((c) => (
            <Link
              key={c}
              to={`/shop?category=${encodeURIComponent(c)}`}
              className="font-medium text-white/70 transition hover:text-coral"
            >
              {c}
            </Link>
          ))}
          <Link to="/shop?featured=true" className="font-medium text-gold transition hover:text-gold-light">
            🔥 Today's Deals
          </Link>
        </div>
      </div>

      {/* mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-white/10 bg-midnight-600 md:hidden"
          >
            <form onSubmit={handleSearch} className="container-px mx-auto py-3">
              <div className="flex items-center overflow-hidden rounded-full bg-white">
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  type="text"
                  placeholder="Search products..."
                  className="w-full px-4 py-2.5 text-sm text-midnight-900 outline-none"
                />
                <button type="submit" className="px-4 text-midnight-500">
                  <Search size={18} />
                </button>
              </div>
            </form>
            <div className="container-px mx-auto flex flex-col gap-1 pb-4">
              {categories.map((c) => (
                <Link
                  key={c}
                  onClick={() => setMobileOpen(false)}
                  to={`/shop?category=${encodeURIComponent(c)}`}
                  className="rounded-lg px-2 py-2.5 text-sm font-medium text-white/80 hover:bg-white/10"
                >
                  {c}
                </Link>
              ))}
              <Link
                onClick={() => setMobileOpen(false)}
                to="/wishlist"
                className="rounded-lg px-2 py-2.5 text-sm font-medium text-white/80 hover:bg-white/10"
              >
                Wishlist
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
