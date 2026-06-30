import Address from "../models/Address.js";

export const saveAddress = async (req, res) => {
  try {
    if (req.body.isDefault) {
      await Address.updateMany({ userId: req.user._id }, { isDefault: false });
    }
    const address = await Address.create({ ...req.body, userId: req.user._id });
    res.status(201).json({ success: true, message: "Address saved successfully", address });
  } catch (error) {
    res.status(500).json({ success: false, message: "Error saving address", error: error.message });
  }
};

export const getAddresses = async (req, res) => {
  try {
    const addresses = await Address.find({ userId: req.user._id }).sort({ isDefault: -1, createdAt: -1 });
    res.json({ success: true, addresses });
  } catch (error) {
    res.status(500).json({ success: false, message: "Error fetching address", error: error.message });
  }
};

export const deleteAddress = async (req, res) => {
  try {
    await Address.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
    res.json({ success: true, message: "Address removed" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Error deleting address", error: error.message });
  }
};
