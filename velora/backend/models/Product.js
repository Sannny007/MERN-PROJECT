import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema(
  {
    user: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "User", 
    required: true 
  },
    name: { 
    type: String, 
    required: true 
  },
    rating: { 
    type: Number, 
    required: true, 
    min: 1, max: 5 },
    comment: {
    type: String, 
    default: "" 
  },
  },
  { timestamps: true }
);

const productSchema = new mongoose.Schema(
  {
    title: { 
    type: String, 
    required: true, 
    trim: true, 
    index: true 
  },
    description: { 
    type: String, 
    default: "" 
  },
    price: { 
    type: Number, 
    required: true 
  },
    mrp: { 
    type: Number, 
    default: 0 
  },
    category: { 
    type: String, 
    required: true, 
    index: true 
  },
    brand: { 
    type: String, 
    default: "Velora" 
  },
    images: [
      { 
      type: String 
    }],
    image: { type: String },
    stock: { type: Number,
    default: 0 },
    rating: { 
    type: Number, 
    default: 0 
  },
    numReviews: {
    type: Number, 
    default: 0 
  },
    reviews: [reviewSchema],
    tags: [
      { 
      type: String 
    }],
    featured: { 
    type: Boolean, 
    default: false 
  },
    discountPercent: { 
    type: Number, 
    default: 0 
  },
  },
  { timestamps: true }
);

productSchema.index({ title: "text", description: "text", category: "text", brand: "text" });

export default mongoose.model("Product", productSchema);
