import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Heart, ShoppingCart } from "lucide-react";
import RatingStars from "./RatingStars";
import useCartStore from "../store/cartStore";
import useAuthStore from "../store/authStore";
import { toast } from "react-toastify";

export default function ProductCard({ product, onToggleWishlist, isWishlisted }) {
  const addToCart = useCartStore((s) => s.addToCart);
  const user = useAuthStore((s) => s.user);

  const handleAdd = (e) => {
    e.preventDefault();
    if (!user) {
      toast.info("Please login to add items to your cart");
      return;
    }
    addToCart(product._id, 1);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    if (!user) {
      toast.info("Please login to use wishlist");
      return;
    }
    onToggleWishlist?.(product._id);
  };

  const img = product.images?.[0] || product.image;

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="group relative"
    >
      <Link to={`/product/${product._id}`} className="card-surface block overflow-hidden">
        <div className="relative aspect-square overflow-hidden bg-midnight-50">
          <img
            src={img}
            alt={product.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          {product.discountPercent > 0 && (
            <span className="absolute left-3 top-3 rounded-full bg-coral px-2.5 py-1 text-xs font-bold text-white shadow-glow">
              {product.discountPercent}% OFF
            </span>
          )}
          <button
            onClick={handleWishlist}
            aria-label="Toggle wishlist"
            className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-midnight-500 shadow transition hover:bg-coral hover:text-white"
          >
            <Heart size={16} fill={isWishlisted ? "currentColor" : "none"} />
          </button>
        </div>

        <div className="space-y-1.5 p-4">
          <p className="text-xs font-medium uppercase tracking-wide text-midnight-300">{product.brand}</p>
          <h3 className="line-clamp-2 min-h-[2.6em] font-display text-sm font-semibold text-midnight-900">
            {product.title}
          </h3>
          <RatingStars rating={product.rating || 0} count={product.numReviews || 0} />
          <div className="flex items-baseline gap-2 pt-1">
            <span className="font-display text-lg font-bold text-midnight-900">
              ₹{product.price?.toLocaleString("en-IN")}
            </span>
            {product.mrp > product.price && (
              <span className="text-xs text-midnight-300 line-through">
                ₹{product.mrp?.toLocaleString("en-IN")}
              </span>
            )}
          </div>
        </div>
      </Link>

      <button
        onClick={handleAdd}
        className="absolute bottom-4 right-4 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-midnight-500 text-white opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 hover:bg-coral"
        aria-label="Add to cart"
      >
        <ShoppingCart size={16} />
      </button>
    </motion.div>
  );
}
