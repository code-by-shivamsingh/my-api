import express from "express";
import { validate } from "../middlewares/validate.js";
import { userSchema } from "../controllers/user.validator.js"; 
import User from "../models/user.model.js";

const router = express.Router();

router.post("/register", validate(userSchema), async (req, res) => {
  try {
    const user = await User.create(req.body);
    res.json({
      message: "User registered successfully!",
      user,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
