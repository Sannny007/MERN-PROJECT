import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../../api/axios";
import ProductForm from "./ProductForm";

export default function AddProduct() {
  const navigate = useNavigate();

  const handleSubmit = async (payload) => {
    try {
      await api.post("/products", payload);
      toast.success("Product created successfully");
      navigate("/admin/products");
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not create product");
    }
  };

  return (
    <div>
      <h1 className="mb-6 font-display text-2xl font-bold text-midnight-900">Add New Product</h1>
      <ProductForm onSubmit={handleSubmit} submitLabel="Create Product" />
    </div>
  );
}
