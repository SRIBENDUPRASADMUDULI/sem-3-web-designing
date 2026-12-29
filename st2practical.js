const express = require('express');
const mongoose = require('mongoose');

const app = express();

app.use(express.json());


mongoose.connect('mongodb://127.0.0.1:27017/studentDB')
  .then(() => {
    console.log('MongoDB Connected Successfully');

    
    app.get('/', (req, res) => {
      res.send(`
        <h1>Welcome to Student Management System</h1>
        <p>MongoDB Connected Successfully!</p>
        <a href="/students">View All Students</a>
      `);
    });

    
    app.get('/students', async (req, res) => {
      try {
        const students = await Student.find();
        res.json(students);
      } catch (err) {
        res.status(500).json({ message: err.message });
      }
    });

  
    app.get('/students/:id', async (req, res) => {
      try {
        const student = await Student.findById(req.params.id);

        if (!student) {
          return res.status(404).json({ message: 'Student not found' });
        }

        res.json(student);
      } catch (err) {
        res.status(400).json({ message: 'Invalid id' });
      }
    });

    
    app.post('/students', async (req, res) => {
      try {
        const student = await Student.create(req.body);
        res.status(201).json(student);
      } catch (err) {
        res.status(400).json({ message: err.message });
      }
    });

    
    app.put('/students/:id', async (req, res) => {
      try {
        const student = await Student.findByIdAndUpdate(
          req.params.id,
          req.body,
          { new: true, runValidators: true }
        );

        if (!student) {
          return res.status(404).json({ message: 'Student not found' });
        }

        res.json(student);
      } catch (err) {
        res.status(400).json({ message: 'Invalid id or data' });
      }
    });

    
    app.delete('/students/:id', async (req, res) => {
      try {
        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student) {
          return res.status(404).json({ message: 'Student not found' });
        }

        res.json({ message: 'Student deleted', student });
      } catch (err) {
        res.status(400).json({ message: 'Invalid id' });
      }
    });

  
    app.listen(5000, () => {
      console.log('Server running at http://localhost:5000');
    });
  })
  .catch((err) => {
    console.log('MongoDB Connection Error:', err.message);
  });


const studentSchema = new mongoose.Schema({
  name: String,
  age: Number,
  course: String
});

const Student = mongoose.model('Student', studentSchema, 'students');