import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <div className="container">
      <h1>404 — Page not found</h1>
      <Link to="/">Go to courses</Link>
    </div>
  );
}

export default NotFoundPage;