import { useState } from "react";
import StudentCard from "./StudentCard.jsx";

function App() {
  const [students, setStudents] = useState([
    { id: 1, name: "Rahul", age: 22, course: "Java" },
    { id: 2, name: "Priya", age: 21, course: "React" }
  ]);

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    course: "Java"
  });

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((currentForm) => ({
      ...currentForm,
      [name]: value
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const newStudent = {
      id: Date.now(),
      name: formData.name.trim(),
      age: formData.age,
      course: formData.course
    };

    setStudents((currentStudents) => [
      ...currentStudents,
      newStudent
    ]);

    setFormData({
      name: "",
      age: "",
      course: "Java"
    });
  }

  return (
    <main className="app-card">
      <h1>Student Management System</h1>
      <p className="subtitle">
        Add student details and display them as student cards.
      </p>

      <section className="form-section">
        <h2>Add New Student</h2>

        <form className="student-form" onSubmit={handleSubmit}>
          <label htmlFor="name">Student Name</label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Enter student name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <label htmlFor="age">Age</label>
          <input
            id="age"
            name="age"
            type="number"
            min="1"
            placeholder="Enter age"
            value={formData.age}
            onChange={handleChange}
            required
          />

          <label htmlFor="course">Course</label>
          <select
            id="course"
            name="course"
            value={formData.course}
            onChange={handleChange}
          >
            <option value="Java">Java</option>
            <option value="React">React</option>
            <option value="Python">Python</option>
          </select>

          <button type="submit">Add Student</button>
        </form>
      </section>

      <section className="students-section">
        <h2>Student List ({students.length})</h2>

        <div className="student-list">
          {students.map((student) => (
            <StudentCard
              key={student.id}
              name={student.name}
              age={student.age}
              course={student.course}
            />
          ))}
        </div>

        <p className="hint">Try adding a student to update the list.</p>
      </section>
    </main>
  );
}

export default App;