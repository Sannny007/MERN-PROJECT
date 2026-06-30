import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Smartphone, Shirt, Home as HomeIcon, Sparkles, Truck, ShieldCheck, RotateCcw } from "lucide-react";
import api from "../api/axios";
import HeroScene from "../three/HeroScene";
import ProductCard from "../components/ProductCard";
import { ProductCardSkeleton } from "../components/Loader";
import useAuthStore from "../store/authStore";
import { toast } from "react-toastify";

const categoryTiles = [
  { name: "Electronics", icon: Smartphone, color: "from-coral to-coral-dark" },
  { name: "Fashion", icon: Shirt, color: "from-gold to-gold-light" },
  { name: "Home & Kitchen", icon: HomeIcon, color: "from-midnight-400 to-midnight-300" },
  { name: "Beauty", icon: Sparkles, color: "from-coral-light to-gold" },
];

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);
  const [wishlist, setWishlist] = useState([]);
  const user = useAuthStore((s) => s.user);

  useEffect(() => {
    api
      .get("/products?featured=true&limit=8")
      .then((res) => setFeatured(res.data.products))
      .finally(() => setLoading(false));

    if (user) {
      api.get("/wishlist").then((res) => setWishlist(res.data.wishlist.map((p) => p._id)));
    }
  }, [user]);

  const toggleWishlist = async (productId) => {
    try {
      const { data } = await api.post("/wishlist/toggle", { productId });
      setWishlist(data.wishlist.map((p) => p._id));
      toast.success(data.added ? "Added to wishlist" : "Removed from wishlist");
    } catch {
      toast.error("Something went wrong");
    }
  };

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden bg-midnight-500">
        <HeroScene />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight-500 via-midnight-500/40 to-transparent" />
        <div className="container-px relative z-10 mx-auto flex min-h-[78vh] flex-col items-start justify-center py-20 sm:min-h-[85vh]">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="label-eyebrow mb-4"
          >
            The Big Shopping Destination
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="max-w-2xl font-display text-5xl font-bold leading-[1.05] text-white sm:text-6xl md:text-7xl"
          >
            Shop big.
            <br />
            <span className="text-coral">Live better.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-5 max-w-md text-base text-white/60 sm:text-lg"
          >
            Millions of products. Unbeatable prices. Now preview every product in interactive 3D
            before you buy.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <Link to="/shop" className="btn-primary">
              Start Shopping <ArrowRight size={18} />
            </Link>
            <Link to="/shop?featured=true" className="btn-secondary !border-white/30 !text-white hover:!bg-white hover:!text-midnight-900">
              Today's Deals
            </Link>
          </motion.div>
        </div>
      </section>

      {/* PERK STRIP */}
      <section className="border-b border-black/5 bg-white">
        <div className="container-px mx-auto grid grid-cols-3 gap-4 py-6 text-center sm:text-left">
          {[
            { icon: Truck, t: "Free delivery over ₹499" },
            { icon: RotateCcw, t: "7-day easy returns" },
            { icon: ShieldCheck, t: "Secure checkout" },
          ].map((p) => (
            <div key={p.t} className="flex flex-col items-center gap-2 sm:flex-row">
              <p.icon className="text-coral" size={20} />
              <span className="text-xs font-medium text-midnight-700 sm:text-sm">{p.t}</span>
            </div>
          ))}
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="container-px mx-auto py-14">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="label-eyebrow mb-2">Browse</p>
            <h2 className="font-display text-3xl font-bold text-midnight-900">Shop by Category</h2>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {categoryTiles.map((c, i) => (
            <motion.div
              key={c.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <Link
                to={`/shop?category=${encodeURIComponent(c.name)}`}
                className={`group flex h-36 flex-col items-center justify-center gap-3 rounded-2xl bg-gradient-to-br ${c.color} p-4 text-white shadow-card transition-transform hover:-translate-y-1 sm:h-44`}
              >
                <c.icon size={32} className="transition-transform group-hover:scale-110" />
                <span className="text-center text-sm font-semibold sm:text-base">{c.name}</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="container-px mx-auto py-10">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="label-eyebrow mb-2">Hand-picked</p>
            <h2 className="font-display text-3xl font-bold text-midnight-900">Featured Products</h2>
          </div>
          <Link to="/shop" className="hidden items-center gap-1 text-sm font-semibold text-coral hover:underline sm:flex">
            View all <ArrowRight size={16} />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {loading
            ? Array.from({ length: 8 }).map((_, i) => <ProductCardSkeleton key={i} />)
            : featured.map((p) => (
                <ProductCard
                  key={p._id}
                  product={p}
                  isWishlisted={wishlist.includes(p._id)}
                  onToggleWishlist={toggleWishlist}
                />
              ))}
        </div>
      </section>

      {/* BANNER CTA */}
      <section className="container-px mx-auto py-14">
        <div className="relative overflow-hidden rounded-3xl bg-midnight-900 px-8 py-16 text-center sm:py-20">
          <div className="pointer-events-none absolute inset-0 bg-grid-pattern bg-[size:24px_24px] opacity-10" />
          <p className="label-eyebrow mb-3">Velora 3D Preview</p>
          <h3 className="mx-auto max-w-xl font-display text-3xl font-bold text-white sm:text-4xl">
            See it before you buy it — rotate every product in full 3D.
          </h3>
          <Link to="/shop" className="btn-primary mt-7 inline-flex">
            Explore Products <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
}
