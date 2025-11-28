import express from "express";
import { registerUser, login, getUser } from "../controllers/user.controller.js";

import { auth } from "../middlewares/auth.js";



const router = express.Router();

router.post("/", registerUser);
router.post("/login", login);
router.get("/:userId", auth, getUser);

export default router;
