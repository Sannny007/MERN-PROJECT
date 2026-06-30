import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { MapPin, Plus, CreditCard, Banknote, CheckCircle2 } from "lucide-react";
import api from "../api/axios";
import useCartStore from "../store/cartStore";
import useAuthStore from "../store/authStore";

function loadRazorpayScript() {
  return new Promise((resolve) => {
    if (window.Razorpay) return resolve(true);
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export default function Checkout() {
  const { items, fetchCart, clearCart } = useCartStore();
  const user = useAuthStore((s) => s.user);
  const navigate = useNavigate();

  const [addresses, setAddresses] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [placing, setPlacing] = useState(false);
  const [form, setForm] = useState({
    fullName: "", phone: "", addressLine: "", city: "", state: "", pincode: "",
  });

  useEffect(() => {
    if (!user) return navigate("/login");
    fetchCart();
    api.get("/address").then((res) => {
      setAddresses(res.data.addresses);
      const def = res.data.addresses.find((a) => a.isDefault) || res.data.addresses[0];
      if (def) setSelectedAddress(def._id);
    });
  }, [user]);

  const validItems = items.filter((i) => i.productId);
  const subtotal = validItems.reduce((acc, i) => acc + (i.productId?.price || 0) * i.quantity, 0);
  const shipping = subtotal > 499 || subtotal === 0 ? 0 : 49;
  const tax = Math.round(subtotal * 0.02);
  const total = subtotal + shipping + tax;

  const saveAddress = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post("/address", { ...form, isDefault: addresses.length === 0 });
      setAddresses((a) => [data.address, ...a]);
      setSelectedAddress(data.address._id);
      setShowForm(false);
      setForm({ fullName: "", phone: "", addressLine: "", city: "", state: "", pincode: "" });
      toast.success("Address added");
    } catch {
      toast.error("Could not save address");
    }
  };

  const buildOrderItems = () =>
    validItems.map((i) => ({
      productId: i.productId._id,
      title: i.productId.title,
      image: i.productId.images?.[0] || i.productId.image,
      price: i.productId.price,
      quantity: i.quantity,
    }));

  const placeOrder = async () => {
    if (!selectedAddress) return toast.error("Please select a shipping address");
    const address = addresses.find((a) => a._id === selectedAddress);
    setPlacing(true);

    try {
      if (paymentMethod === "COD") {
        await api.post("/orders", {
          items: buildOrderItems(),
          shippingAddress: address,
          paymentMethod: "COD",
          itemsPrice: subtotal,
          shippingPrice: shipping,
          taxPrice: tax,
          totalPrice: total,
        });
        clearCart();
        toast.success("Order placed successfully!");
        navigate("/orders");
      } else {
        const sdkLoaded = await loadRazorpayScript();
        if (!sdkLoaded) {
          toast.error("Could not load payment gateway. Try COD instead.");
          setPlacing(false);
          return;
        }

        const { data } = await api.post("/payment/razorpay/order", { amount: total });
        if (!data.success) {
          toast.error(data.message || "Payment gateway not configured. Use COD.");
          setPlacing(false);
          return;
        }

        const options = {
          key: data.key,
          amount: data.order.amount,
          currency: "INR",
          name: "Velora",
          description: "Order Payment",
          order_id: data.order.id,
          handler: async (response) => {
            try {
              await api.post("/payment/razorpay/verify", response);
              await api.post("/orders", {
                items: buildOrderItems(),
                shippingAddress: address,
                paymentMethod: "Razorpay",
                paymentResult: response,
                itemsPrice: subtotal,
                shippingPrice: shipping,
                taxPrice: tax,
                totalPrice: total,
              });
              clearCart();
              toast.success("Payment successful! Order placed.");
              navigate("/orders");
            } catch {
              toast.error("Payment verification failed");
            }
          },
          prefill: { name: user.name, email: user.email, contact: address.phone },
          theme: { color: "#FF5470" },
        };

        const rzp = new window.Razorpay(options);
        rzp.open();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not place order");
    } finally {
      setPlacing(false);
    }
  };

  return (
    <div className="container-px mx-auto py-8">
      <h1 className="mb-6 font-display text-2xl font-bold text-midnight-900 sm:text-3xl">Checkout</h1>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          {/* address */}
          <div className="card-surface p-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="flex items-center gap-2 font-display text-lg font-bold text-midnight-900">
                <MapPin size={18} className="text-coral" /> Shipping Address
              </h3>
              <button onClick={() => setShowForm((s) => !s)} className="flex items-center gap-1 text-sm font-semibold text-coral">
                <Plus size={14} /> Add New
              </button>
            </div>

            {showForm && (
              <form onSubmit={saveAddress} className="mb-5 grid grid-cols-1 gap-3 rounded-xl bg-midnight-50/60 p-4 sm:grid-cols-2">
                <input required placeholder="Full Name" value={form.fullName} onChange={(e) => setForm((f) => ({ ...f, fullName: e.target.value }))} className="input-field" />
                <input required placeholder="Phone Number" value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} className="input-field" />
                <input required placeholder="Address Line" value={form.addressLine} onChange={(e) => setForm((f) => ({ ...f, addressLine: e.target.value }))} className="input-field sm:col-span-2" />
                <input required placeholder="City" value={form.city} onChange={(e) => setForm((f) => ({ ...f, city: e.target.value }))} className="input-field" />
                <input required placeholder="State" value={form.state} onChange={(e) => setForm((f) => ({ ...f, state: e.target.value }))} className="input-field" />
                <input required placeholder="Pincode" value={form.pincode} onChange={(e) => setForm((f) => ({ ...f, pincode: e.target.value }))} className="input-field" />
                <button type="submit" className="btn-primary sm:col-span-2">Save Address</button>
              </form>
            )}

            <div className="space-y-3">
              {addresses.length === 0 && !showForm && (
                <p className="text-sm text-midnight-300">No saved addresses. Add one to continue.</p>
              )}
              {addresses.map((a) => (
                <label
                  key={a._id}
                  className={`flex cursor-pointer items-start gap-3 rounded-xl border-2 p-4 transition ${
                    selectedAddress === a._id ? "border-coral bg-coral/5" : "border-midnight-100"
                  }`}
                >
                  <input
                    type="radio"
                    checked={selectedAddress === a._id}
                    onChange={() => setSelectedAddress(a._id)}
                    className="mt-1 accent-coral"
                  />
                  <div className="text-sm">
                    <p className="font-semibold text-midnight-900">{a.fullName} · {a.phone}</p>
                    <p className="text-midnight-500">{a.addressLine}, {a.city}, {a.state} - {a.pincode}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* payment */}
          <div className="card-surface p-6">
            <h3 className="mb-4 font-display text-lg font-bold text-midnight-900">Payment Method</h3>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label className={`flex cursor-pointer items-center gap-3 rounded-xl border-2 p-4 transition ${paymentMethod === "COD" ? "border-coral bg-coral/5" : "border-midnight-100"}`}>
                <input type="radio" checked={paymentMethod === "COD"} onChange={() => setPaymentMethod("COD")} className="accent-coral" />
                <Banknote size={20} className="text-midnight-500" />
                <span className="text-sm font-semibold text-midnight-900">Cash on Delivery</span>
              </label>
              <label className={`flex cursor-pointer items-center gap-3 rounded-xl border-2 p-4 transition ${paymentMethod === "Razorpay" ? "border-coral bg-coral/5" : "border-midnight-100"}`}>
                <input type="radio" checked={paymentMethod === "Razorpay"} onChange={() => setPaymentMethod("Razorpay")} className="accent-coral" />
                <CreditCard size={20} className="text-midnight-500" />
                <span className="text-sm font-semibold text-midnight-900">Card / UPI (Razorpay)</span>
              </label>
            </div>
          </div>
        </div>

        {/* summary */}
        <div className="card-surface h-fit p-6">
          <h3 className="font-display text-lg font-bold text-midnight-900">Order Summary</h3>
          <div className="mt-4 max-h-48 space-y-3 overflow-y-auto pr-1">
            {validItems.map((i) => (
              <div key={i.productId._id} className="flex items-center gap-3">
                <img src={i.productId.images?.[0] || i.productId.image} alt="" className="h-12 w-12 rounded-lg object-cover" />
                <div className="flex-1 text-xs">
                  <p className="line-clamp-1 font-medium text-midnight-900">{i.productId.title}</p>
                  <p className="text-midnight-300">Qty: {i.quantity}</p>
                </div>
                <span className="text-sm font-semibold text-midnight-900">₹{(i.productId.price * i.quantity).toLocaleString("en-IN")}</span>
              </div>
            ))}
          </div>
          <div className="my-4 border-t border-dashed border-midnight-100" />
          <div className="space-y-2 text-sm text-midnight-600">
            <div className="flex justify-between"><span>Subtotal</span><span>₹{subtotal.toLocaleString("en-IN")}</span></div>
            <div className="flex justify-between"><span>Shipping</span><span>{shipping === 0 ? "Free" : `₹${shipping}`}</span></div>
            <div className="flex justify-between"><span>Tax</span><span>₹{tax.toLocaleString("en-IN")}</span></div>
            <div className="flex justify-between font-display text-base font-bold text-midnight-900">
              <span>Total</span><span>₹{total.toLocaleString("en-IN")}</span>
            </div>
          </div>
          <button
            onClick={placeOrder}
            disabled={placing || validItems.length === 0}
            className="btn-primary mt-6 w-full disabled:opacity-50"
          >
            <CheckCircle2 size={18} /> {placing ? "Placing Order..." : "Place Order"}
          </button>
        </div>
      </div>
    </div>
  );
}
