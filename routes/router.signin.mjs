import express from "express";
import user from "../models/user.mjs";
import bcrypt from "bcrypt";
const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { email, password } = req.body;
    const userdata = await user.findOne({ email });
    if (!userdata) {
      return res.status(404).json({ error: "User not found" });
    }
    const isMatch = await bcrypt.compare(password, userdata.password);
    if (isMatch) {
      res.status(200).json({ status: "Logged in" });
    } else {
      res.status(401).json({ error: "Invalid password" });
    }
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

export default router;
