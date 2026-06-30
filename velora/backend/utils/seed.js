import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import connectDB from "../config/db.js";
import Product from "../models/Product.js";
import User from "../models/User.js";

dotenv.config();

const products = [
  {
    title: "Velora Wireless ANC Headphones",
    description: "Premium over-ear wireless headphones with active noise cancellation, 40hr battery life, and studio-grade sound.",
    price: 4999, mrp: 8999, category: "Electronics", brand: "Velora Audio",
    images: ["https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800"],
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800",
    stock: 50, featured: true, discountPercent: 44, tags: ["headphones", "audio"],
  },
  {
    title: "UltraSlim 5G Smartphone",
    description: "6.7-inch AMOLED display, 256GB storage, triple camera setup, 5G ready with all-day battery.",
    price: 24999, mrp: 32999, category: "Electronics", brand: "Velora Mobile",
    images: ["https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800"],
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800",
    stock: 30, featured: true, discountPercent: 24, tags: ["phone", "mobile"],
  },
  {
    title: "Smart Fitness Watch Pro",
    description: "Track heart rate, SpO2, sleep, and 100+ workout modes. AMOLED always-on display.",
    price: 2999, mrp: 5999, category: "Electronics", brand: "Velora Wear",
    images: ["https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800"],
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800",
    stock: 80, featured: true, discountPercent: 50, tags: ["watch", "fitness"],
  },
  {
    title: "Classic Running Sneakers",
    description: "Lightweight breathable mesh sneakers built for everyday comfort and performance running.",
    price: 1999, mrp: 3499, category: "Fashion", brand: "Velora Sport",
    images: ["https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800"],
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800",
    stock: 100, featured: true, discountPercent: 42, tags: ["shoes", "sneakers"],
  },
  {
    title: "Men's Slim Fit Casual Shirt",
    description: "100% cotton breathable fabric, perfect for office or casual wear.",
    price: 799, mrp: 1499, category: "Fashion", brand: "Velora Fashion",
    images: ["https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800"],
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800",
    stock: 120, discountPercent: 46, tags: ["shirt", "men"],
  },
  {
    title: "Espresso Coffee Maker",
    description: "15-bar pump pressure espresso machine with milk frother for café-style coffee at home.",
    price: 5499, mrp: 8999, category: "Home & Kitchen", brand: "Velora Home",
    images: ["https://images.unsplash.com/photo-1517256064527-09c73fc73e38?w=800"],
    image: "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?w=800",
    stock: 40, featured: true, discountPercent: 38, tags: ["coffee", "kitchen"],
  },
  {
    title: "Non-Stick Cookware Set (5pc)",
    description: "Durable non-stick cookware set including pans and pots, induction friendly.",
    price: 2499, mrp: 4499, category: "Home & Kitchen", brand: "Velora Home",
    images: ["https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800"],
    image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800",
    stock: 60, discountPercent: 44, tags: ["cookware", "kitchen"],
  },
  {
    title: "Gaming Laptop 16GB RAM RTX",
    description: "High-performance gaming laptop with dedicated graphics, 16GB RAM, 512GB SSD.",
    price: 64999, mrp: 84999, category: "Electronics", brand: "Velora Tech",
    images: ["https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800"],
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800",
    stock: 15, featured: true, discountPercent: 24, tags: ["laptop", "gaming"],
  },
  {
    title: "Bluetooth Portable Speaker",
    description: "360° immersive sound, IPX7 waterproof, 24hr playtime portable speaker.",
    price: 1499, mrp: 2999, category: "Electronics", brand: "Velora Audio",
    images: ["https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800"],
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800",
    stock: 90, discountPercent: 50, tags: ["speaker", "audio"],
  },
  {
    title: "Women's Floral Maxi Dress",
    description: "Elegant flowy floral maxi dress, perfect for summer outings.",
    price: 1299, mrp: 2299, category: "Fashion", brand: "Velora Fashion",
    images: ["https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800"],
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800",
    stock: 70, featured: true, discountPercent: 43, tags: ["dress", "women"],
  },
  {
    title: "Air Fryer 5L Digital",
    description: "Healthy oil-free cooking with digital touch panel and 8 preset modes.",
    price: 3499, mrp: 5999, category: "Home & Kitchen", brand: "Velora Home",
    images: ["https://images.unsplash.com/photo-1648223478755-9b6e69a9b91c?w=800"],
    image: "https://images.unsplash.com/photo-1648223478755-9b6e69a9b91c?w=800",
    stock: 55, discountPercent: 41, tags: ["airfryer", "kitchen"],
  },
  {
    title: "Organic Skincare Gift Set",
    description: "Natural and organic skincare set with cleanser, serum, and moisturizer.",
    price: 1199, mrp: 1999, category: "Beauty", brand: "Velora Glow",
    images: ["https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800"],
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800",
    stock: 65, featured: true, discountPercent: 40, tags: ["skincare", "beauty"],
  },
];

const seed = async () => {
  await connectDB();
  await Product.deleteMany();
  await Product.insertMany(products);

  const adminExists = await User.findOne({ email: "admin@velora.com" });
  if (!adminExists) {
    const hashed = await bcrypt.hash("admin123", 10);
    await User.create({ name: "Velora Admin", email: "admin@velora.com", password: hashed, role: "admin" });
  }

  console.log("Seed complete. Admin login: admin@velora.com / admin123");
  process.exit();
};

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
