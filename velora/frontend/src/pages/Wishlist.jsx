import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { toast } from "react-toastify";
import api from "../api/axios";
import ProductCard from "../components/ProductCard";
import Loader from "../components/Loader";
import useAuthStore from "../store/authStore";

export default function Wishlist() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = useAuthStore((s) => s.user);

  const load = () => {
    api.get("/wishlist").then((res) => setProducts(res.data.wishlist)).finally(() => setLoading(false));
  };

  useEffect(() => {
    if (user) load();
    else setLoading(false);
  }, [user]);

  const toggleWishlist = async (productId) => {
    const { data } = await api.post("/wishlist/toggle", { productId });
    setProducts(data.wishlist);
    toast.success(data.added ? "Added to wishlist" : "Removed from wishlist");
  };

  if (!user) {
    return (
      <div className="container-px mx-auto flex min-h-[60vh] flex-col items-center justify-center text-center">
        <Heart size={48} className="text-midnight-200" />
        <h2 className="mt-4 font-display text-xl font-bold text-midnight-900">Please login to view your wishlist</h2>
        <Link to="/login" className="btn-primary mt-5">Login</Link>
      </div>
    );
  }

  if (loading) return <Loader full />;

  return (
    <div className="container-px mx-auto py-8">
      <h1 className="mb-6 font-display text-2xl font-bold text-midnight-900 sm:text-3xl">My Wishlist</h1>
      {products.length === 0 ? (
        <div className="flex min-h-[40vh] flex-col items-center justify-center text-center">
          <Heart size={48} className="text-midnight-200" />
          <h2 className="mt-4 font-display text-lg font-bold text-midnight-900">Your wishlist is empty</h2>
          <Link to="/shop" className="btn-primary mt-5">Browse Products</Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p._id} product={p} isWishlisted onToggleWishlist={toggleWishlist} />
          ))}
        </div>
      )}
    </div>
  );
}
