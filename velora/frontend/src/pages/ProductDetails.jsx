import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Heart, ShoppingCart, Truck, ShieldCheck, RotateCcw, Star, Box } from "lucide-react";
import { toast } from "react-toastify";
import api from "../api/axios";
import Loader from "../components/Loader";
import RatingStars from "../components/RatingStars";
import Product3DViewer from "../three/Product3DViewer";
import useCartStore from "../store/cartStore";
import useAuthStore from "../store/authStore";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImg, setActiveImg] = useState(0);
  const [view3D, setView3D] = useState(false);
  const [qty, setQty] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: "" });

  const addToCart = useCartStore((s) => s.addToCart);
  const user = useAuthStore((s) => s.user);

  const load = () => {
    setLoading(true);
    api
      .get(`/products/${id}`)
      .then((res) => setProduct(res.data.product))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
    window.scrollTo(0, 0);
    if (user) {
      api.get("/wishlist").then((res) => {
        setIsWishlisted(res.data.wishlist.some((p) => p._id === id));
      });
    }
  }, [id]);

  if (loading) return <Loader full />;
  if (!product) return <div className="container-px mx-auto py-20 text-center">Product not found.</div>;

  const images = product.images?.length ? product.images : [product.image];

  const handleWishlist = async () => {
    if (!user) return toast.info("Please login to use wishlist");
    const { data } = await api.post("/wishlist/toggle", { productId: id });
    setIsWishlisted(data.added);
    toast.success(data.added ? "Added to wishlist" : "Removed from wishlist");
  };

  const submitReview = async (e) => {
    e.preventDefault();
    if (!user) return toast.info("Please login to write a review");
    try {
      await api.post(`/products/${id}/reviews`, reviewForm);
      toast.success("Review submitted");
      setReviewForm({ rating: 5, comment: "" });
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not submit review");
    }
  };

  return (
    <div className="container-px mx-auto py-8">
      <div className="mb-6 text-xs text-midnight-300">
        <Link to="/" className="hover:text-coral">Home</Link> /{" "}
        <Link to={`/shop?category=${product.category}`} className="hover:text-coral">{product.category}</Link> /{" "}
        <span className="text-midnight-700">{product.title}</span>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        {/* image / 3D column */}
        <div>
          <div className="mb-3 flex justify-end">
            <button
              onClick={() => setView3D((v) => !v)}
              className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${
                view3D ? "bg-coral text-white shadow-glow" : "bg-midnight-50 text-midnight-700 hover:bg-midnight-100"
              }`}
            >
              <Box size={16} /> {view3D ? "Exit 3D View" : "View in 3D"}
            </button>
          </div>

          {view3D ? (
            <Product3DViewer image={images[activeImg]} />
          ) : (
            <motion.div
              key={activeImg}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="aspect-square overflow-hidden rounded-3xl bg-white shadow-card"
            >
              <img src={images[activeImg]} alt={product.title} className="h-full w-full object-cover" />
            </motion.div>
          )}

          {images.length > 1 && (
            <div className="mt-4 flex gap-3">
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImg(i)}
                  className={`h-16 w-16 overflow-hidden rounded-xl border-2 transition ${
                    activeImg === i ? "border-coral" : "border-transparent opacity-70"
                  }`}
                >
                  <img src={img} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* details column */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-coral">{product.brand}</p>
          <h1 className="mt-2 font-display text-2xl font-bold text-midnight-900 sm:text-3xl">{product.title}</h1>
          <div className="mt-3">
            <RatingStars rating={product.rating || 0} count={product.numReviews || 0} />
          </div>

          <div className="mt-5 flex items-baseline gap-3">
            <span className="font-display text-3xl font-bold text-midnight-900">
              ₹{product.price?.toLocaleString("en-IN")}
            </span>
            {product.mrp > product.price && (
              <>
                <span className="text-lg text-midnight-300 line-through">
                  ₹{product.mrp?.toLocaleString("en-IN")}
                </span>
                <span className="text-sm font-semibold text-green-600">{product.discountPercent}% off</span>
              </>
            )}
          </div>
          <p className="mt-1 text-xs text-midnight-300">Inclusive of all taxes</p>

          <p className="mt-6 text-sm leading-relaxed text-midnight-600">{product.description}</p>

          <div className="mt-6 flex items-center gap-3">
            <span className="text-sm font-semibold text-midnight-700">
              {product.stock > 0 ? `In Stock (${product.stock} available)` : "Out of Stock"}
            </span>
          </div>

          <div className="mt-5 flex items-center gap-4">
            <div className="flex items-center overflow-hidden rounded-full border border-midnight-100">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="px-4 py-2 text-lg">−</button>
              <span className="w-10 text-center text-sm font-semibold">{qty}</span>
              <button onClick={() => setQty((q) => q + 1)} className="px-4 py-2 text-lg">+</button>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-4">
            <button
              disabled={product.stock === 0}
              onClick={() => addToCart(product._id, qty)}
              className="btn-primary flex-1 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <ShoppingCart size={18} /> Add to Cart
            </button>
            <button
              onClick={handleWishlist}
              className={`flex h-[50px] w-[50px] items-center justify-center rounded-full border-2 transition ${
                isWishlisted ? "border-coral bg-coral text-white" : "border-midnight-100 text-midnight-500 hover:border-coral hover:text-coral"
              }`}
            >
              <Heart size={20} fill={isWishlisted ? "currentColor" : "none"} />
            </button>
          </div>

          <div className="mt-8 grid grid-cols-3 gap-4 border-t border-black/5 pt-6">
            {[
              { icon: Truck, t: "Free Delivery" },
              { icon: RotateCcw, t: "7-Day Returns" },
              { icon: ShieldCheck, t: "Secure Payment" },
            ].map((p) => (
              <div key={p.t} className="flex flex-col items-center gap-2 text-center">
                <p.icon size={20} className="text-coral" />
                <span className="text-xs font-medium text-midnight-600">{p.t}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* reviews */}
      <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_360px]">
        <div>
          <h2 className="font-display text-xl font-bold text-midnight-900">
            Customer Reviews ({product.numReviews || 0})
          </h2>
          <div className="mt-5 space-y-5">
            {product.reviews?.length === 0 && (
              <p className="text-sm text-midnight-300">No reviews yet. Be the first to review this product.</p>
            )}
            {product.reviews?.map((r) => (
              <div key={r._id} className="card-surface p-5">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-midnight-900">{r.name}</p>
                  <div className="flex items-center gap-1 text-gold">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={14} fill={i < r.rating ? "currentColor" : "none"} className={i < r.rating ? "" : "text-midnight-100"} />
                    ))}
                  </div>
                </div>
                <p className="mt-2 text-sm text-midnight-600">{r.comment}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="card-surface h-fit p-6">
          <h3 className="font-display text-lg font-bold text-midnight-900">Write a Review</h3>
          <form onSubmit={submitReview} className="mt-4 space-y-4">
            <div>
              <p className="mb-2 text-sm font-medium text-midnight-700">Your Rating</p>
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <button
                    type="button"
                    key={i}
                    onClick={() => setReviewForm((f) => ({ ...f, rating: i + 1 }))}
                  >
                    <Star
                      size={24}
                      className={i < reviewForm.rating ? "text-gold" : "text-midnight-100"}
                      fill={i < reviewForm.rating ? "currentColor" : "none"}
                    />
                  </button>
                ))}
              </div>
            </div>
            <textarea
              value={reviewForm.comment}
              onChange={(e) => setReviewForm((f) => ({ ...f, comment: e.target.value }))}
              placeholder="Share your experience..."
              rows={4}
              className="input-field"
              required
            />
            <button type="submit" className="btn-primary w-full">
              Submit Review
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
