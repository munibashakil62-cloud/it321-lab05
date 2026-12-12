import { useEffect, useState } from "react";
import CourseCard from "../components/CourseCard";

function CoursesPage({ courses }) {
  const [search, setSearch] = useState("");

  const shown = courses.filter((c) =>
    (c.code + " " + c.title)
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const totalCredits = shown.reduce(
    (sum, c) => sum + c.creditHours,
    0
  );

  useEffect(() => {
    document.title = `Courses (${courses.length})`;
  }, [courses.length]);

  return (
    <div className="container">
      <h1>Courses</h1>

      <input
        placeholder="Search courses..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {shown.length === 0 && <p>No courses found.</p>}

      {shown.map((course) => (
        <CourseCard key={course.id} course={course} />
      ))}

      <h3>Total credit hours: {totalCredits}</h3>
    </div>
  );
}

export default CoursesPage;