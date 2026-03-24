import express from "express";
import { createOrder, captureOrder, getPayments } from "../controllers/payment.controller.js";

const router = express.Router();

router.post("/create-order", createOrder);
router.post("/capture-order", captureOrder);
router.get("/payments", getPayments);

export default router;