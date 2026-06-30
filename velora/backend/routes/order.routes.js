import express from "express";
import {
  createOrder,
  getMyOrders,
  getOrderById,
  getAllOrders,
  updateOrderStatus,
} from "../controllers/order.controller.js";
import { protect, admin } from "../middleware/auth.js";

const router = express.Router();

router.use(protect);
router.post("/", createOrder);
router.get("/my", getMyOrders);
router.get("/all", admin, getAllOrders);
router.put("/:id/status", admin, updateOrderStatus);
router.get("/:id", getOrderById);

export default router;
