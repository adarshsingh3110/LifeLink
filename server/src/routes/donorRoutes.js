import { Router } from "express";
import { getProfile, saveProfile } from "../controllers/donorController.js";
import { requireAuth, requireRole } from "../middleware/auth.js";

const router = Router();
router.use(requireAuth, requireRole("donor"));
router.get("/me", getProfile);
router.put("/me", saveProfile);

export default router;