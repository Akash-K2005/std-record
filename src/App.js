import React, { useState, useEffect } from "react";

function App() {
  // ✅ Persistent storage (NO DATA LOSS)
  const [students, setStudents] = useState(() => {
    const data = localStorage.getItem("students");
    return data ? JSON.parse(data) : [];
  });

  const [form, setForm] = useState({
    name: "",
    age: "",
    course: "",
    grade: ""
  });

  const [editIndex, setEditIndex] = useState(null);
  const [search, setSearch] = useState("");

  // ✅ Auto-save
  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!form.name) return;

    if (editIndex !== null) {
      const updated = [...students];
      updated[editIndex] = form;
      setStudents(updated);
      setEditIndex(null);
    } else {
      setStudents([...students, form]);
    }

    setForm({ name: "", age: "", course: "", grade: "" });
  };

  const handleEdit = (index) => {
    setForm(students[index]);
    setEditIndex(index);
  };

  const handleDelete = (index) => {
    setStudents(students.filter((_, i) => i !== index));
  };

  const filtered = students.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <h1 className="title">🎓 Student Record System</h1>

      {/* Search */}
      <input
        className="search"
        placeholder="Search student..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Form */}
      <div className="form">
        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} />
        <input name="age" placeholder="Age" value={form.age} onChange={handleChange} />
        <input name="course" placeholder="Course" value={form.course} onChange={handleChange} />
        <input name="grade" placeholder="Grade" value={form.grade} onChange={handleChange} />

        <button onClick={handleSubmit}>
          {editIndex !== null ? "Update" : "Add Student"}
        </button>
      </div>

      {/* Cards */}
      <div className="container">
        {filtered.map((s, i) => (
          <div className="card" key={i}>
            <h2>{s.name}</h2>
            <p>🎂 Age: {s.age}</p>
            <p>📘 Course: {s.course}</p>
            <p>⭐ Grade: {s.grade}</p>

            <div className="actions">
              <button className="edit" onClick={() => handleEdit(i)}>Edit</button>
              <button className="delete" onClick={() => handleDelete(i)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;