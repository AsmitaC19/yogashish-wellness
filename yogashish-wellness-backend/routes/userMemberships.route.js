import express from "express";
import {
  getMySubscription,
  subscribeMembership,
} from "../controllers/userMembership.controller.js";

const router = express.Router();

router.get("/me", getMySubscription);
router.post("/subscribe", subscribeMembership);

export default router;
