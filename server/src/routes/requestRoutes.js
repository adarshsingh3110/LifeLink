import { Router } from "express";
import { createRequest, hospitalRequests, donorRequests, respond } from "../controllers/requestController.js";
import { requireAuth, requireRole } from "../middleware/auth.js";

const router = Router();
router.use(requireAuth);
router.post("/", requireRole("hospital"), createRequest);
router.get("/hospital", requireRole("hospital"), hospitalRequests);
router.get("/donor", requireRole("donor"), donorRequests);
router.patch("/:id/respond", requireRole("donor"), respond);

export default router;