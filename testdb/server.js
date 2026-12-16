const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json()); // Middleware to parse incoming JSON

// 1. Connect to local MongoDB
mongoose.connect('mongodb://localhost:27017/test')
  .then(() => console.log('Connected to MongoDB'))
  .catch((err) => console.error('MongoDB connection error:', err));

// 2. Define a Schema & Model
const studentSchema = new mongoose.Schema({
  student_id: String,
  name: String,
  email: String,
  age: Number,
  department: String,
  year: Number,
  cgpa: Number,
  skills: [String],
  is_active: Boolean
});

const Student = mongoose.model('Student', studentSchema);

// 3. API Routes
// GET all students
app.get('/students', async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST a new student
app.post('/students', async (req, res) => {
  try {
    const newStudent = new Student(req.body);
    const savedStudent = await newStudent.save();
    res.status(201).json(savedStudent);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// 4. Start Server
app.listen(3000, () => {
  console.log('Server running on http://localhost:3000/students');
});