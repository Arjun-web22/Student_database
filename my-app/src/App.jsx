import { useState, useEffect } from "react";
import "./App.css";

function App() {
  // ✅ Load from localStorage BEFORE effects run
  const [students, setStudents] = useState(() => {
    try {
      const saved = localStorage.getItem("students");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [form, setForm] = useState({ name: "", roll: "", course: "" });
  const [editingIndex, setEditingIndex] = useState(null);

  // ✅ Save to localStorage whenever students change
  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  // Input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Add / Update
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.roll || !form.course) return;

    if (editingIndex !== null) {
      const updated = [...students];
      updated[editingIndex] = form;
      setStudents(updated);
      setEditingIndex(null);
    } else {
      setStudents([...students, form]);
    }
    setForm({ name: "", roll: "", course: "" });
  };

  // Edit
  const handleEdit = (index) => {
    setForm(students[index]);
    setEditingIndex(index);
  };

  // Delete
  const handleDelete = (index) => {
    setStudents(students.filter((_, i) => i !== index));
    setEditingIndex(null);
  };

  return (
    <div className="container">
      <h1>🎓 Student Database</h1>

      <form onSubmit={handleSubmit} className="student-form">
        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={form.name}
          onChange={handleChange}
        />
        <input
          type="text"
          name="roll"
          placeholder="Enter Roll No"
          value={form.roll}
          onChange={handleChange}
        />
        <input
          type="text"
          name="course"
          placeholder="Enter Course"
          value={form.course}
          onChange={handleChange}
        />

        <div className="btn-group">
          <button
            type="submit"
            className={editingIndex !== null ? "update-btn" : "add-btn"}
          >
            {editingIndex !== null ? "Update Student" : "Add Student"}
          </button>

          {editingIndex !== null && (
            <button
              type="button"
              className="cancel-btn"
              onClick={() => {
                setForm({ name: "", roll: "", course: "" });
                setEditingIndex(null);
              }}
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <h2>📋 Student List</h2>
      {students.length === 0 ? (
        <p>No students added yet.</p>
      ) : (
        <table className="student-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Roll No</th>
              <th>Course</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s, index) => (
              <tr key={index}>
                <td>{s.name}</td>
                <td>{s.roll}</td>
                <td>{s.course}</td>
                <td>
                  <button className="edit-btn" onClick={() => handleEdit(index)}>
                    Edit
                  </button>
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(index)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default App;
