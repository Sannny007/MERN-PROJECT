import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Pencil, Trash2, Search } from "lucide-react";
import { toast } from "react-toastify";
import api from "../../api/axios";
import Loader from "../../components/Loader";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const load = () => {
    setLoading(true);
    api.get("/products", { params: { search, limit: 50 } }).then((res) => {
      setProducts(res.data.products);
      setLoading(false);
    });
  };

  useEffect(() => {
    const t = setTimeout(load, 300);
    return () => clearTimeout(t);
  }, [search]);

  const handleDelete = async (id) => {
    if (!confirm("Delete this product permanently?")) return;
    try {
      await api.delete(`/products/${id}`);
      toast.success("Product deleted");
      setProducts((p) => p.filter((x) => x._id !== id));
    } catch {
      toast.error("Could not delete product");
    }
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-2xl font-bold text-midnight-900">Products</h1>
        <Link to="/admin/products/new" className="btn-primary">Add Product</Link>
      </div>

      <div className="relative mt-5 max-w-sm">
        <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-midnight-300" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products..."
          className="input-field pl-10"
        />
      </div>

      {loading ? (
        <Loader />
      ) : (
        <div className="card-surface mt-5 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-black/5 bg-midnight-50/50 text-xs uppercase text-midnight-300">
                <th className="px-4 py-3">Product</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Price</th>
                <th className="px-4 py-3">Stock</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p._id} className="border-b border-black/5 last:border-0">
                  <td className="flex items-center gap-3 px-4 py-3">
                    <img src={p.images?.[0] || p.image} alt="" className="h-10 w-10 rounded-lg object-cover" />
                    <span className="line-clamp-1 max-w-[220px] font-medium text-midnight-800">{p.title}</span>
                  </td>
                  <td className="px-4 py-3 text-midnight-500">{p.category}</td>
                  <td className="px-4 py-3 font-semibold text-midnight-900">₹{p.price?.toLocaleString("en-IN")}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${p.stock > 0 ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                      {p.stock > 0 ? `${p.stock} in stock` : "Out of stock"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-2">
                      <Link to={`/admin/products/edit/${p._id}`} className="rounded-lg p-2 text-midnight-500 hover:bg-midnight-50 hover:text-coral">
                        <Pencil size={16} />
                      </Link>
                      <button onClick={() => handleDelete(p._id)} className="rounded-lg p-2 text-midnight-500 hover:bg-midnight-50 hover:text-red-500">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {products.length === 0 && (
            <p className="py-10 text-center text-sm text-midnight-300">No products found.</p>
          )}
        </div>
      )}
    </div>
  );
}
