
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import CourseForm from "../components/CourseForm";

function AddCoursePage({ onAdd }) {
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const handleAdd = async (course) => {
    try {
      setError("");
      await onAdd(course);
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="container">
      <h1>Add Course</h1>

      {error && <p className="error">{error}</p>}

      <CourseForm
        onSubmit={handleAdd}
        buttonText="Add Course"
      />
    </div>
  );
}

export default AddCoursePage;
