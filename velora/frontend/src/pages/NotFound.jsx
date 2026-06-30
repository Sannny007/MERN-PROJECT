import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="container-px mx-auto flex min-h-[70vh] flex-col items-center justify-center text-center">
      <span className="font-display text-7xl font-bold text-midnight-100">404</span>
      <h1 className="mt-2 font-display text-2xl font-bold text-midnight-900">Page not found</h1>
      <p className="mt-2 text-sm text-midnight-300">The page you're looking for doesn't exist.</p>
      <Link to="/" className="btn-primary mt-6">Back to Home</Link>
    </div>
  );
}
