import express from "express";
import {
  showAllPaket,
  showPaketById,
  createNewPaket,
  deletePaketById,
  updatePaketById,
} from "../controllers/paket.controller.js";

const router = express.Router();

router.get("/", showAllPaket);
router.get("/:paket_id", showPaketById);
router.post("/", createNewPaket);
router.delete("/:paket_id", deletePaketById);
router.patch("/:paket_id", updatePaketById);

export default router;
