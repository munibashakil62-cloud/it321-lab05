
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import CourseForm from "../components/CourseForm";

function CourseDetailsPage({ courses, onUpdate, onDelete }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState("");

  const course = courses.find((c) => c.id === Number(id));

  if (!course) {
    return <h2>Course not found</h2>;
  }

  const handleUpdate = async (data) => {
    try {
      setError("");
      await onUpdate(course.id, data);
      setEditing(false);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async () => {
    if (window.confirm(`Delete ${course.code}?`)) {
      try {
        setError("");
        await onDelete(course.id);
        navigate("/");
      } catch (err) {
        setError(err.message);
      }
    }
  };

  return (
    <div className="container">
      <h1>{course.code} - {course.title}</h1>
      <p>{course.creditHours} credit hours</p>

      {error && <p className="error">{error}</p>}

      {editing ? (
        <CourseForm
          initialValues={course}
          onSubmit={handleUpdate}
          buttonText="Save Changes"
        />
      ) : (
        <>
          <button onClick={() => setEditing(true)}>Edit</button>
          <button onClick={handleDelete}>Delete</button>
        </>
      )}
    </div>
  );
}

export default CourseDetailsPage;
