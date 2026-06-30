import mongoose from "mongoose";

const addressSchema = new mongoose.Schema(
  {
    userId: { 
      type: mongoose.Schema.Types.ObjectId,
       required: true,
        ref: "User" 
      },
      fullName: { 
      type: String,
      required: true
      },
      phone: {
      type: String,
      required: true 
      },
      addressLine: {
      type: String,
      required: true 
      },
      city: {
      type: String,
      required: true 
      },
      state: { 
      type: String,
      required: true 
      },
      pincode: {
      type: String,
      required: true 
      },
      isDefault: { 
      type: Boolean,
      default: false 
      },
  },
  { timestamps: true }
);

export default mongoose.model("Address", addressSchema);
