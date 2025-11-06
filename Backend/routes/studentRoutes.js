import express from "express";
import Student from "../models/Student.js";

const router = express.Router();

// Get all students
router.get("/", async (req, res) => {
  const students = await Student.find();
  res.json(students);
});

// Add a student
router.post("/", async (req, res) => {
  const { name, email, course } = req.body;
  const student = new Student({ name, email, course });
  await student.save();
  res.json(student);
});

// Update student
router.put("/:id", async (req, res) => {
  const { name, email, course } = req.body;
  const updated = await Student.findByIdAndUpdate(
    req.params.id,
    { name, email, course },
    { new: true }
  );
  res.json(updated);
});

// Delete student
router.delete("/:id", async (req, res) => {
  await Student.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

export default router;
