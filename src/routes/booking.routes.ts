import { Router } from "express";
import { body } from "express-validator";
import { requireAuth } from "../middlewares/auth.middleware";
import { runValidation } from "../middlewares/validate.middleware";
import { createBooking } from "../controllers/booking.controller";

const router = Router();

router.post(
  "/bookings",
  requireAuth,
  runValidation([
    body("providerId").isMongoId(),
    body("serviceId").isMongoId(),
    body("startTime").isISO8601(),
    body("endTime").isISO8601()
  ]),
  createBooking
);

export default router;
