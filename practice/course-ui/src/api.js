
const API_URL = "http://localhost:3000";

export async function getCourses() {
  const response = await fetch(`${API_URL}/courses`);

  if (!response.ok) {
    throw new Error("Failed to fetch courses");
  }

  return response.json();
}

export async function getCourse(id) {
  const response = await fetch(`${API_URL}/courses/${id}`);

  if (!response.ok) {
    throw new Error("Course not found");
  }

  return response.json();
}

export async function createCourse(course) {
  const response = await fetch(`${API_URL}/courses`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(course)
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to add course");
  }

  return data;
}

export async function updateCourse(id, course) {
  const response = await fetch(`${API_URL}/courses/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(course)
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to update course");
  }

  return data;
}

export async function deleteCourse(id) {
  const response = await fetch(`${API_URL}/courses/${id}`, {
    method: "DELETE"
  });

  if (!response.ok) {
    throw new Error("Failed to delete course");
  }

  return true;
}
