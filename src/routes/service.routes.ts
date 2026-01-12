import { Router } from "express";
import {
  createService,
  getServices
} from "../controllers/service.controller";
import {
  requireAuth,
  requireProvider
} from "../middlewares/auth.middleware";

const router = Router();

router.post("/", requireAuth, requireProvider, createService);
router.get("/", getServices);

export default router;
