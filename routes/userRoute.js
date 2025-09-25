import {
  registerUser,
  loginUser,
  getAllUsers,
} from "../controllers/userController.js";
import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);

router.get("/allUsers", authMiddleware, getAllUsers);

export default router;
