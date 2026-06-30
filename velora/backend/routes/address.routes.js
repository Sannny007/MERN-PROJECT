import express from "express";
import { saveAddress, getAddresses, deleteAddress } from "../controllers/address.controller.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.use(protect);
router.post("/", saveAddress);
router.get("/", getAddresses);
router.delete("/:id", deleteAddress);

export default router;
