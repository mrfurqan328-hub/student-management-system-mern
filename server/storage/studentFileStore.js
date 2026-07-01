const fs = require("fs/promises");
const path = require("path");
const { randomUUID } = require("crypto");

const dataDir = path.join(__dirname, "..", "data");
const dataFile = path.join(dataDir, "students.json");

const ensureStore = async () => {
  await fs.mkdir(dataDir, { recursive: true });

  try {
    await fs.access(dataFile);
  } catch {
    await fs.writeFile(dataFile, "[]\n");
  }
};

const readStudents = async () => {
  await ensureStore();
  const content = await fs.readFile(dataFile, "utf8");
  return JSON.parse(content || "[]");
};

const writeStudents = async (students) => {
  await ensureStore();
  await fs.writeFile(dataFile, `${JSON.stringify(students, null, 2)}\n`);
};

const validateStudent = (student) => {
  const requiredFields = ["name", "rollNo", "department", "semester", "session"];
  const missingField = requiredFields.find((field) => !String(student[field] || "").trim());

  if (missingField) {
    throw new Error(`${missingField} is required`);
  }
};

const createStudent = async (studentData) => {
  validateStudent(studentData);

  const students = await readStudents();
  const now = new Date().toISOString();
  const student = {
    _id: randomUUID(),
    name: studentData.name.trim(),
    rollNo: studentData.rollNo.trim(),
    department: studentData.department.trim(),
    semester: studentData.semester.trim(),
    session: studentData.session.trim(),
    createdAt: now,
    updatedAt: now,
  };

  students.unshift(student);
  await writeStudents(students);
  return student;
};

const getStudents = async () => {
  const students = await readStudents();
  return students.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
};

const updateStudent = async (id, studentData) => {
  validateStudent(studentData);

  const students = await readStudents();
  const index = students.findIndex((student) => student._id === id);

  if (index === -1) {
    return null;
  }

  students[index] = {
    ...students[index],
    name: studentData.name.trim(),
    rollNo: studentData.rollNo.trim(),
    department: studentData.department.trim(),
    semester: studentData.semester.trim(),
    session: studentData.session.trim(),
    updatedAt: new Date().toISOString(),
  };

  await writeStudents(students);
  return students[index];
};

const deleteStudent = async (id) => {
  const students = await readStudents();
  const nextStudents = students.filter((student) => student._id !== id);

  if (nextStudents.length === students.length) {
    return false;
  }

  await writeStudents(nextStudents);
  return true;
};

module.exports = {
  createStudent,
  getStudents,
  updateStudent,
  deleteStudent,
};
