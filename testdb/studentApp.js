const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

const DB_URI = 'mongodb://localhost:27017/test_db'; // database: test_db
const COLLECTION = 'students_test'; // collection: students_test

// Connect to MongoDB
mongoose
  .connect(DB_URI)
  .then(() => console.log(`MongoDB connected -> test_db.${COLLECTION}`))
  .catch((err) => console.log('MongoDB error:', err.message));

// Student schema and model (3rd argument pins the collection name exactly)
const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: Number,
  course: String,
});
const Student = mongoose.model('Student', studentSchema, COLLECTION);

// Get all students
app.get('/students_test', async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get one student
app.get('/students_test/:id', async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.json(student);
  } catch (err) {
    res.status(400).json({ message: 'Invalid id' });
  }
});

// Add a new student
app.post('/students_test', async (req, res) => {
  try {
    const student = await Student.create(req.body);
    res.status(201).json(student);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Update a student
app.put('/students_test/:id', async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.json(student);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Delete a student
app.delete('/students_test/:id', async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.json({ message: 'Student deleted', student });
  } catch (err) {
    res.status(400).json({ message: 'Invalid id' });
  }
});

app.listen(5000, () => console.log('Server running on http://localhost:5000/students_test'));