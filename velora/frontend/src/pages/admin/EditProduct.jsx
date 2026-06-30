import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../../api/axios";
import ProductForm from "./ProductForm";
import Loader from "../../components/Loader";

export default function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [initial, setInitial] = useState(null);

  useEffect(() => {
    api.get(`/products/${id}`).then((res) => {
      const p = res.data.product;
      setInitial({
        title: p.title,
        description: p.description,
        price: p.price,
        mrp: p.mrp,
        category: p.category,
        brand: p.brand,
        stock: p.stock,
        images: (p.images || []).join(", "),
        featured: p.featured,
        discountPercent: p.discountPercent,
      });
    });
  }, [id]);

  const handleSubmit = async (payload) => {
    try {
      await api.put(`/products/${id}`, payload);
      toast.success("Product updated successfully");
      navigate("/admin/products");
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not update product");
    }
  };

  if (!initial) return <Loader full />;

  return (
    <div>
      <h1 className="mb-6 font-display text-2xl font-bold text-midnight-900">Edit Product</h1>
      <ProductForm initial={initial} onSubmit={handleSubmit} submitLabel="Update Product" />
    </div>
  );
}
