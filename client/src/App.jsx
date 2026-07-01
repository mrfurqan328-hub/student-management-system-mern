import { useEffect, useState } from "react";
import API from "./services/api";
import "./index.css";

function App() {
  const [students, setStudents] = useState([]);
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    rollNo: "",
    department: "",
    semester: "",
    session: "",
  });

  const getStudents = async () => {
    try {
      const res = await API.get("/students");
      setStudents(res.data);
      setError("");
    } catch (error) {
      setError(error.response?.data?.message || "Unable to load students. Make sure the server is running.");
    }
  };

  useEffect(() => {
    getStudents();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      if (editId) {
        await API.put(`/students/${editId}`, formData);
        setEditId(null);
      } else {
        await API.post("/students", formData);
      }

      setFormData({
        name: "",
        rollNo: "",
        department: "",
        semester: "",
        session: "",
      });

      getStudents();
    } catch (error) {
      setError(error.response?.data?.message || "Unable to save student. Make sure the server is running.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEdit = (student) => {
    setEditId(student._id);
    setFormData({
      name: student.name,
      rollNo: student.rollNo,
      department: student.department,
      semester: student.semester,
      session: student.session ?? student.Session ?? "",
    });
  };

  const handleDelete = async (id) => {
    try {
      await API.delete(`/students/${id}`);
      getStudents();
    } catch (error) {
      setError(error.response?.data?.message || "Unable to delete student.");
    }
  };

  return (
    <div className="container">
      <h1>Student Management System</h1>

      <form onSubmit={handleSubmit} className="form">
        <input
          type="text"
          name="name"
          placeholder="Student Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="rollNo"
          placeholder="Roll Number"
          value={formData.rollNo}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="department"
          placeholder="Department"
          value={formData.department}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="semester"
          placeholder="Semester"
          value={formData.semester}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="session"
          placeholder="Session"
          value={formData.session}
          onChange={handleChange}
          required
        />

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Saving..." : editId ? "Update Student" : "Add Student"}
        </button>
      </form>

      {error && <p className="error">{error}</p>}

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Roll No</th>
            <th>Department</th>
            <th>Semester</th>
            <th>Session</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student) => (
            <tr key={student._id}>
              <td>{student.name}</td>
              <td>{student.rollNo}</td>
              <td>{student.department}</td>
              <td>{student.semester}</td>
              <td>{student.session ?? student.Session ?? ""}</td>
              <td>
                <button onClick={() => handleEdit(student)}>Edit</button>
                <button onClick={() => handleDelete(student._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
