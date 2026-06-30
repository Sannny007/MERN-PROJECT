import { useEffect, useState, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import { SlidersHorizontal, X } from "lucide-react";
import api from "../api/axios";
import ProductCard from "../components/ProductCard";
import { ProductCardSkeleton } from "../components/Loader";
import useAuthStore from "../store/authStore";
import { toast } from "react-toastify";

const categories = ["Electronics", "Fashion", "Home & Kitchen", "Beauty"];

export default function Shop() {
  const [params, setParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pages, setPages] = useState(1);
  const [wishlist, setWishlist] = useState([]);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const user = useAuthStore((s) => s.user);

  const search = params.get("search") || "";
  const category = params.get("category") || "all";
  const sort = params.get("sort") || "newest";
  const featured = params.get("featured") || "";
  const page = Number(params.get("page") || 1);
  const minPrice = params.get("minPrice") || "";
  const maxPrice = params.get("maxPrice") || "";

  const updateParam = (key, value) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    next.set("page", "1");
    setParams(next);
  };

  const fetchProducts = useCallback(() => {
    setLoading(true);
    api
      .get("/products", {
        params: { search, category, sort, featured, page, minPrice, maxPrice, limit: 12 },
      })
      .then((res) => {
        setProducts(res.data.products);
        setPages(res.data.pages);
      })
      .finally(() => setLoading(false));
  }, [search, category, sort, featured, page, minPrice, maxPrice]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  useEffect(() => {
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
    <div className="container-px mx-auto py-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-midnight-900 sm:text-3xl">
            {search ? `Results for "${search}"` : category !== "all" ? category : "All Products"}
          </h1>
          <p className="mt-1 text-sm text-midnight-300">{products.length} products found on this page</p>
        </div>
        <button
          onClick={() => setFiltersOpen(true)}
          className="btn-ghost border border-midnight-100 lg:hidden"
        >
          <SlidersHorizontal size={16} /> Filters
        </button>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[240px_1fr]">
        {/* sidebar filters - desktop */}
        <aside className="hidden lg:block">
          <FiltersPanel
            category={category}
            sort={sort}
            minPrice={minPrice}
            maxPrice={maxPrice}
            updateParam={updateParam}
          />
        </aside>

        {/* mobile filters drawer */}
        {filtersOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <div className="absolute inset-0 bg-black/40" onClick={() => setFiltersOpen(false)} />
            <div className="relative ml-auto h-full w-80 overflow-y-auto bg-white p-5">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-display text-lg font-bold">Filters</h3>
                <button onClick={() => setFiltersOpen(false)}>
                  <X size={20} />
                </button>
              </div>
              <FiltersPanel
                category={category}
                sort={sort}
                minPrice={minPrice}
                maxPrice={maxPrice}
                updateParam={updateParam}
              />
            </div>
          </div>
        )}

        {/* product grid */}
        <div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
            {loading
              ? Array.from({ length: 8 }).map((_, i) => <ProductCardSkeleton key={i} />)
              : products.map((p) => (
                  <ProductCard
                    key={p._id}
                    product={p}
                    isWishlisted={wishlist.includes(p._id)}
                    onToggleWishlist={toggleWishlist}
                  />
                ))}
          </div>

          {!loading && products.length === 0 && (
            <div className="py-20 text-center">
              <p className="text-lg font-semibold text-midnight-700">No products found</p>
              <p className="text-sm text-midnight-300">Try adjusting your search or filters</p>
            </div>
          )}

          {pages > 1 && (
            <div className="mt-10 flex items-center justify-center gap-2">
              {Array.from({ length: pages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => updateParam("page", String(i + 1))}
                  className={`h-9 w-9 rounded-full text-sm font-medium transition ${
                    page === i + 1 ? "bg-coral text-white" : "bg-white text-midnight-700 hover:bg-midnight-50"
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function FiltersPanel({ category, sort, minPrice, maxPrice, updateParam }) {
  return (
    <div className="space-y-7">
      <div>
        <p className="mb-3 text-sm font-semibold text-midnight-900">Category</p>
        <div className="space-y-2">
          <label className="flex cursor-pointer items-center gap-2 text-sm text-midnight-600">
            <input
              type="radio"
              checked={category === "all"}
              onChange={() => updateParam("category", "")}
              className="accent-coral"
            />
            All Categories
          </label>
          {categories.map((c) => (
            <label key={c} className="flex cursor-pointer items-center gap-2 text-sm text-midnight-600">
              <input
                type="radio"
                checked={category === c}
                onChange={() => updateParam("category", c)}
                className="accent-coral"
              />
              {c}
            </label>
          ))}
        </div>
      </div>

      <div>
        <p className="mb-3 text-sm font-semibold text-midnight-900">Price Range</p>
        <div className="flex items-center gap-2">
          <input
            type="number"
            placeholder="Min"
            defaultValue={minPrice}
            onBlur={(e) => updateParam("minPrice", e.target.value)}
            className="input-field !py-2 text-sm"
          />
          <span className="text-midnight-300">–</span>
          <input
            type="number"
            placeholder="Max"
            defaultValue={maxPrice}
            onBlur={(e) => updateParam("maxPrice", e.target.value)}
            className="input-field !py-2 text-sm"
          />
        </div>
      </div>

      <div>
        <p className="mb-3 text-sm font-semibold text-midnight-900">Sort By</p>
        <select
          value={sort}
          onChange={(e) => updateParam("sort", e.target.value)}
          className="input-field !py-2 text-sm"
        >
          <option value="newest">Newest</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>
    </div>
  );
}
