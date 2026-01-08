import express from "express";
import user from "../models/user.mjs";
import validateUser from "../utils/validateUser.mjs";
const router = express.Router();
router.post("/", async (req, res) => {
  try {
    const userdata = await user.create(req.body);
    res.status(201).json(userdata);
  } catch (err) {
    res.status(400).json({
      error: err.message,
      message: "This is the region",
    });
  }
});

router.put("/:id", validateUser, async (req, res) => {
  try {
    const updatedUser = await user.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updatedUser) {
      return res.status(404).json({
        error: "User not found",
      });
    }
    res.status(203).json(updatedUser);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const db = await user.find();
    res.status(200).json(db);
  } catch (err) {
    res.status(400).json({ err: err.message });
  }
});
router.get("/:id", async (req, res) => {
  try {
    const db = await user.findById(req.params.id);
    res.status(200).json(db);
  } catch (err) {
    res.status(400).json({ err: "User Not found in the database" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const deletedUser = await user.findByIdAndDelete(req.params.id);
    if (!deletedUser) {
      return res.status(404).json({ error: "User not found" });
    }
    res.status(204).end();
  } catch (err) {
    res.status(400).json({ err: err.message });
  }
});

router.post("/bulk", async (req, res) => {
  try {
    const users = await user.insertMany(req.body);
    res.status(201).json(users);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

export default router;
