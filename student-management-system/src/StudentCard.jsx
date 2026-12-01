function StudentCard({ name, age, course }) {
  return (
    <article className="student-card">
      <h3>{name}</h3>
      <p>Age: {age} | Course: {course}</p>
    </article>
  );
}

export default StudentCard;