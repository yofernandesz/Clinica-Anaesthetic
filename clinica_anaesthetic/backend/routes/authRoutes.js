import express from "express";
import { registerController, loginController } from "../controllers/authController.js";

const router = express.Router();

router.post("/registro", registerController);
router.post("/login", loginController);

export default router;
