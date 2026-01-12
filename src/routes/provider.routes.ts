import { Router } from "express";
import { providerDashboard } from "../controllers/provider.controller";
import { requireAuth, requireProvider } from "../middlewares/auth.middleware";

const router = Router();

router.get("/dashboard", requireAuth, requireProvider, providerDashboard);

export default router;
