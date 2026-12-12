import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import CoursesPage from "./pages/CoursesPage";
import AddCoursePage from "./pages/AddCoursePage";
import CourseDetailsPage from "./pages/CourseDetailsPage";
import NotFoundPage from "./pages/NotFoundPage";
import * as api from "./api";

function App() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadCourses = async () => {
      try {
        const data = await api.getCourses();
        setCourses(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadCourses();
  }, []);

  const addCourse = async (course) => {
    const newCourse = await api.createCourse(course);
    setCourses((prev) => [...prev, newCourse]);
  };

  const updateCourse = async (id, data) => {
    const updatedCourse = await api.updateCourse(id, data);

    setCourses((prev) =>
      prev.map((c) => (c.id === id ? updatedCourse : c))
    );
  };

  const deleteCourse = async (id) => {
    await api.deleteCourse(id);
    setCourses((prev) => prev.filter((c) => c.id !== id));
  };

  return (
    <>
      <Navbar />

      {loading ? (
        <p>Loading courses...</p>
      ) : error ? (
        <p>Error: {error}</p>
      ) : (
        <Routes>
          <Route
            path="/"
            element={<CoursesPage courses={courses} />}
          />

          <Route
            path="/add"
            element={<AddCoursePage onAdd={addCourse} />}
          />

          <Route
            path="/courses/:id"
            element={
              <CourseDetailsPage
                courses={courses}
                onUpdate={updateCourse}
                onDelete={deleteCourse}
              />
            }
          />

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      )}
    </>
  );
}

export default App;