import { request } from "express";
import User from "../models/user.model.js"; 
import { hashPass } from "../utils/password.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";


// REGISTER
export const registerUser = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const hashedPassword = await hashPass(password);
    const newUser = await User.create({ name, email, password: hashedPassword });

    res.status(201).json({
      message: "User created successfully",
      user: {
        _id: newUser._id,
        name: newUser.name,
        email: newUser.email,
      },
    });
  } catch (err) {
    next(err);
  }
};

// LOGIN
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log("req.body : ",req.body );
    
    // Check if user exists
    const user = await User.findOne({ email });
    console.log("user : ",user)
    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    //  Compare passwords
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    // Generate JWT
    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    // Send response
    return res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        email: user.email,
        name: user.name,
      },
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

// GET USER
export const getUser = async (req, res, next) => {
  try {
    const requestUserId = req.params.userId;
    const tokenUserId = req.userId;

    if (requestUserId != tokenUserId) {
      return res.status(403).json({ message: "Not allowed!" });
    }

    const userdata = await User.findById(requestUserId).select("-password");
    console.log("userdata : ",userdata);
    console.log("requestUserId : ",requestUserId);
    if (!userdata) {
      
      return res.status(404).json({ message: "User not found" });
    
    }
      res.status(200).json({
      message: "User fetched successfully",
      user: userdata,
    });
  } catch (err) {
    next(err);
  }
};