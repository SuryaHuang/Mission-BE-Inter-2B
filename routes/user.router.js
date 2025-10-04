import express from "express";
import {
  showAllUser,
  showUserById,
  createNewUser,
  deleteUserById,
  updateUserById,
} from "../controllers/user.controller.js";

const router = express.Router();

router.get("/", showAllUser);
router.get("/:user_id", showUserById);
router.post("/", createNewUser);
router.delete("/:user_id", deleteUserById);
router.patch("/:user_id", updateUserById);

export default router;
