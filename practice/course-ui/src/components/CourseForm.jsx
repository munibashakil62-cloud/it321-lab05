import { useEffect, useRef, useState } from "react";

const emptyCourse = {
  code: "",
  title: "",
  creditHours: 3
};

function CourseForm({
  initialValues = emptyCourse,
  onSubmit,
  buttonText
}) {
  const [form, setForm] = useState(initialValues);
  const [error, setError] = useState("");
  const codeInput = useRef(null);

  useEffect(() => {
    codeInput.current.focus();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.code || !form.title) {
      setError("Code and title are required");
      return;
    }

    setError("");

    onSubmit({
      ...form,
      creditHours: Number(form.creditHours)
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        ref={codeInput}
        name="code"
        placeholder="Course Code"
        value={form.code}
        onChange={handleChange}
      />

      <input
        name="title"
        placeholder="Course Title"
        value={form.title}
        onChange={handleChange}
      />

      <input
        name="creditHours"
        type="number"
        value={form.creditHours}
        onChange={handleChange}
      />

      {error && <p className="error">{error}</p>}

      <button type="submit">{buttonText}</button>
    </form>
  );
}

export default CourseForm;