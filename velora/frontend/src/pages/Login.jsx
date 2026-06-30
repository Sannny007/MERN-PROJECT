import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import { toast } from "react-toastify";
import useAuthStore from "../store/authStore";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const login = useAuthStore((s) => s.login);
  const navigate = useNavigate();
  const location = useLocation();

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(form.email, form.password);
      toast.success("Welcome back!");
      navigate(location.state?.from || "/");
    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-px mx-auto flex min-h-[80vh] items-center justify-center py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card-surface w-full max-w-md p-8"
      >
        <p className="label-eyebrow mb-2">Welcome back</p>
        <h1 className="font-display text-2xl font-bold text-midnight-900">Login to Velora</h1>

        <form onSubmit={submit} className="mt-6 space-y-4">
          <div className="relative">
            <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-midnight-300" />
            <input
              required type="email" placeholder="Email address"
              value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
              className="input-field pl-11"
            />
          </div>
          <div className="relative">
            <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-midnight-300" />
            <input
              required type={showPw ? "text" : "password"} placeholder="Password"
              value={form.password} onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
              className="input-field pl-11 pr-11"
            />
            <button type="button" onClick={() => setShowPw((s) => !s)} className="absolute right-4 top-1/2 -translate-y-1/2 text-midnight-300">
              {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-50">
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-midnight-500">
          New to Velora? <Link to="/signup" className="font-semibold text-coral hover:underline">Create an account</Link>
        </p>
        <p className="mt-3 text-center text-xs text-midnight-300">
          Admin demo: admin@velora.com / admin123
        </p>
      </motion.div>
    </div>
  );
}
