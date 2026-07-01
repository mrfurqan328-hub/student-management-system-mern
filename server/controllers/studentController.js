const Student = require("../models/Student");
const mongoose = require("mongoose");
const fileStore = require("../storage/studentFileStore");

const isMongoConnected = () => mongoose.connection.readyState === 1;


// Add Student

const addStudent = async (req, res) => {
  try {
    console.log("\n ADD STUDENT ");
    console.log("Received Data:");
    console.log(req.body);

    const student = isMongoConnected()
      ? await Student.create(req.body)
      : await fileStore.createStudent(req.body);

    console.log("Student Saved Successfully:");
    console.log(student);

    console.log(
      `Storage Used: ${isMongoConnected() ? "MongoDB" : "Local JSON"}`
    );
    console.log("\n");

    res.status(201).json(student);
  } catch (error) {
    console.error("Error Adding Student:", error.message);
    res.status(400).json({ message: error.message });
  }
};


// Get Students
const getStudents = async (req, res) => {
  try {
    console.log("\n GET STUDENTS");

    const students = isMongoConnected()
      ? await Student.find().sort({ createdAt: -1 })
      : await fileStore.getStudents();

    console.log(`Total Students: ${students.length}`);
    console.log(
      `Storage Used: ${isMongoConnected() ? "MongoDB" : "Local JSON"}`
    );
    console.log("\n");

    res.status(200).json(students);
  } catch (error) {
    console.error("Error Fetching Students:", error.message);
    res.status(500).json({ message: error.message });
  }
};


// Update Student

const updateStudent = async (req, res) => {
  try {
    console.log("\n UPDATE STUDENT ");
    console.log("Student ID:", req.params.id);
    console.log("Updated Data:");
    console.log(req.body);

    const student = isMongoConnected()
      ? await Student.findByIdAndUpdate(req.params.id, req.body, {
          new: true,
          runValidators: true,
        })
      : await fileStore.updateStudent(req.params.id, req.body);

    if (!student) {
      console.log("Student Not Found");
      return res.status(404).json({ message: "Student not found" });
    }

    console.log("Updated Student:");
    console.log(student);

    console.log(
      `Storage Used: ${isMongoConnected() ? "MongoDB" : "Local JSON"}`
    );
    console.log("\n");

    res.status(200).json(student);
  } catch (error) {
    console.error("Error Updating Student:", error.message);
    res.status(400).json({ message: error.message });
  }
};

// Delete Student

const deleteStudent = async (req, res) => {
  try {
    console.log("\n DELETE STUDENT ");
    console.log("Student ID:", req.params.id);

    const student = isMongoConnected()
      ? await Student.findByIdAndDelete(req.params.id)
      : await fileStore.deleteStudent(req.params.id);

    if (!student) {
      console.log("Student Not Found");
      return res.status(404).json({ message: "Student not found" });
    }

    console.log("Deleted Student:");
    console.log(student);

    console.log(
      `Storage Used: ${isMongoConnected() ? "MongoDB" : "Local JSON"}`
    );
    console.log("\n");

    res.status(200).json({ message: "Student deleted" });
  } catch (error) {
    console.error("Error Deleting Student:", error.message);
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  addStudent,
  getStudents,
  updateStudent,
  deleteStudent,
};