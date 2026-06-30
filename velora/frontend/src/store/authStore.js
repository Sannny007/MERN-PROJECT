import { create } from "zustand";
import api from "../api/axios";

const useAuthStore = create((set, get) => ({
  user: JSON.parse(localStorage.getItem("velora_user") || "null"),
  token: localStorage.getItem("velora_token") || null,
  loading: false,

  login: async (email, password) => {
    const { data } = await api.post("/auth/login", { email, password });
    localStorage.setItem("velora_token", data.token);
    localStorage.setItem("velora_user", JSON.stringify(data.user));
    set({ user: data.user, token: data.token });
    return data;
  },

  signup: async (name, email, password) => {
    const { data } = await api.post("/auth/signup", { name, email, password });
    localStorage.setItem("velora_token", data.token);
    localStorage.setItem("velora_user", JSON.stringify(data.user));
    set({ user: data.user, token: data.token });
    return data;
  },

  logout: () => {
    localStorage.removeItem("velora_token");
    localStorage.removeItem("velora_user");
    set({ user: null, token: null });
  },

  updateUser: (user) => {
    localStorage.setItem("velora_user", JSON.stringify(user));
    set({ user });
  },

  isAdmin: () => get().user?.role === "admin",
}));

export default useAuthStore;
