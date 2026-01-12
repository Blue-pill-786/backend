import { Router } from "express";
import {
  addAvailability,
  getProviderAvailability
} from "../controllers/Availability.controller";
import {
  requireAuth,
  requireProvider
} from "../middlewares/auth.middleware";

const router = Router();

router.post("/", requireAuth, requireProvider, addAvailability);
router.get("/:providerId", getProviderAvailability);

export default router;
