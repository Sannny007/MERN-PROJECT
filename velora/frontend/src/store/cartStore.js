import { create } from "zustand";
import api from "../api/axios";
import { toast } from "react-toastify";

const useCartStore = create((set, get) => ({
  items: [],
  loading: false,

  fetchCart: async () => {
    try {
      set({ loading: true });
      const { data } = await api.get("/cart");
      set({ items: data.cart?.items || [], loading: false });
    } catch (err) {
      set({ loading: false });
    }
  },

  addToCart: async (productId, quantity = 1) => {
    try {
      const { data } = await api.post("/cart/add", { productId, quantity });
      set({ items: data.cart.items });
      toast.success("Added to cart");
    } catch (err) {
      toast.error(err.response?.data?.message || "Please login to add to cart");
    }
  },

  updateQuantity: async (productId, quantity) => {
    const { data } = await api.put("/cart/update", { productId, quantity });
    set({ items: data.cart.items });
  },

  removeFromCart: async (productId) => {
    const { data } = await api.delete(`/cart/remove/${productId}`);
    set({ items: data.cart.items });
    toast.info("Item removed");
  },

  clearCart: () => set({ items: [] }),

  count: () => get().items.reduce((acc, i) => acc + i.quantity, 0),

  total: () =>
    get().items.reduce((acc, i) => acc + (i.productId?.price || 0) * i.quantity, 0),
}));

export default useCartStore;
