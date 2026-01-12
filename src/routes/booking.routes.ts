import { Router } from "express";
import {
  createBooking,
  acceptBooking,
  cancelBooking,
  getMyBookings
} from "../controllers/booking.controller";
import { requireAuth, requireProvider } from "../middlewares/auth.middleware";

const router = Router();

router.post("/", requireAuth, createBooking);
router.post("/:id/accept", requireAuth, requireProvider, acceptBooking);
router.post("/:id/cancel", requireAuth, cancelBooking);
router.get("/me", requireAuth, getMyBookings);

export default router;
