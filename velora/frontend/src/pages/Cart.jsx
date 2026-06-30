import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Trash2, Minus, Plus, ShoppingBag, ArrowRight } from "lucide-react";
import useCartStore from "../store/cartStore";
import useAuthStore from "../store/authStore";

export default function Cart() {
  const { items, fetchCart, updateQuantity, removeFromCart } = useCartStore();
  const user = useAuthStore((s) => s.user);
  const navigate = useNavigate();

  useEffect(() => {
    if (user) fetchCart();
  }, [user]);

  if (!user) {
    return (
      <div className="container-px mx-auto flex min-h-[60vh] flex-col items-center justify-center text-center">
        <ShoppingBag size={48} className="text-midnight-200" />
        <h2 className="mt-4 font-display text-xl font-bold text-midnight-900">Please login to view your cart</h2>
        <Link to="/login" className="btn-primary mt-5">Login</Link>
      </div>
    );
  }

  const validItems = items.filter((i) => i.productId);
  const subtotal = validItems.reduce((acc, i) => acc + (i.productId?.price || 0) * i.quantity, 0);
  const shipping = subtotal > 499 || subtotal === 0 ? 0 : 49;
  const total = subtotal + shipping;

  if (validItems.length === 0) {
    return (
      <div className = "container-px mx-auto flex min-h-[60vh] flex-col items-center justify-center text-center">
        <ShoppingBag size={48} className ="text-midnight-200" />
        <h2 className = "mt-4 font-display text-xl font-bold text-midnight-900">Your cart is empty</h2>
        <p className = "mt-1 text-sm text-midnight-300">Looks like you haven't added anything yet.</p>
        <Link to = "/shop" className="btn-primary mt-5">Start Shopping</Link>
      </div>
    );
  }

  return (
    <div className = "container-px mx-auto py-8">
      <h1 className = "mb-6 font-display text-2xl font-bold text-midnight-900 sm:text-3xl">
        Shopping Cart ({validItems.length})
      </h1>

      <div className = "grid grid-cols-1 gap-8 lg:grid-cols-[1fr_360px]">
        <div className = "space-y-4">
          <AnimatePresence>
            {validItems.map((item) => {
              const p = item.productId;
              return (
                <motion.div
                  key = {p._id}
                  initial = {{ opacity: 0, y: 10 }}
                  animate = {{ opacity: 1, y: 0 }}
                  exit = {{ opacity: 0, x: -50 }}
                  className = "card-surface flex gap-4 p-4"
                >
                  <Link to={`/product/${p._id}`} className="h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-midnight-50">
                    <img src={p.images?.[0] || p.image} alt={p.title} className="h-full w-full object-cover" />
                  </Link>
                  <div className ="flex flex-1 flex-col justify-between">
                    <div className ="flex items-start justify-between gap-2">
                      <div>
                        <Link to = {`/product/${p._id}`} className="line-clamp-1 font-display text-sm font-semibold text-midnight-900 hover:text-coral sm:text-base">
                          {p.title}
                        </Link>
                        <p className="text-xs text-midnight-300">{p.brand}</p>
                      </div>
                      <button onClick={() => removeFromCart(p._id)} className="text-midnight-300 hover:text-coral">
                        <Trash2 size={18} />
                      </button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center overflow-hidden rounded-full border border-midnight-100">
                        <button
                          onClick={() => updateQuantity(p._id, item.quantity - 1)}
                          className="px-3 py-1.5"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-8 text-center text-sm font-semibold">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(p._id, item.quantity + 1)}
                          className="px-3 py-1.5"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <span className="font-display font-bold text-midnight-900">
                        ₹{(p.price * item.quantity).toLocaleString("en-IN")}
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        <div className="card-surface h-fit p-6">
          <h3 className="font-display text-lg font-bold text-midnight-900">Order Summary</h3>
          <div className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between text-midnight-600">
              <span>Subtotal</span>
              <span>₹{subtotal.toLocaleString("en-IN")}</span>
            </div>
            <div className="flex justify-between text-midnight-600">
              <span>Shipping</span>
              <span>{shipping === 0 ? "Free" : `₹${shipping}`}</span>
            </div>
            <div className="my-2 border-t border-dashed border-midnight-100" />
            <div className="flex justify-between font-display text-base font-bold text-midnight-900">
              <span>Total</span>
              <span>₹{total.toLocaleString("en-IN")}</span>
            </div>
          </div>
          <button onClick={() => navigate("/checkout")} className="btn-primary mt-6 w-full">
            Proceed to Checkout <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
