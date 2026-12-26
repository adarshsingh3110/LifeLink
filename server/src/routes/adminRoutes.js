import { Router } from "express";
import { listHospitals, setVerified } from "../controllers/adminController.js";
import { requireAuth, requireRole } from "../middleware/auth.js";

const router = Router();
router.use(requireAuth, requireRole("admin")); // sirf admin
router.get("/hospitals", listHospitals);
router.patch("/hospitals/:id", setVerified);

export default router;