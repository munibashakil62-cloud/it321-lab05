import { Link } from "react-router-dom";

function CourseCard({ course }) {
  return (
    <div className="card">
      <h3>{course.code} — {course.title}</h3>
      <p>{course.creditHours} credit hours</p>
      <Link to={`/courses/${course.id}`}>View Details</Link>
    </div>
  );
}

export default CourseCard;