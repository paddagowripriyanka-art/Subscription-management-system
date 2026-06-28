const express = require("express");
const router = express.Router();

const Subscription = require("../models/subscription");


// CREATE subscription
router.post("/", async (req, res) => {
  try {
    const subscription = new Subscription(req.body);
    const saved = await subscription.save();
    res.status(201).json(saved);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// GET all subscriptions
router.get("/", async (req, res) => {
  try {
    const data = await Subscription.find();
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// GET subscription by email (verification)
router.get("/:email", async (req, res) => {
  try {
    const sub = await Subscription.findOne({
      email: req.params.email
    });

    if (!sub) {
      return res.status(404).json({ message: "Subscription not found" });
    }

    res.json(sub);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// UPDATE subscription
router.put("/:id", async (req, res) => {
  try {
    const updated = await Subscription.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "Subscription not found" });
    }

    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// DELETE subscription
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Subscription.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "Subscription not found" });
    }

    res.json({ message: "Deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;