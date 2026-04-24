import Link from "next/link";

export const metadata = {
  title: "Page Not Found",
  description: "The page you are looking for does not exist",
};

export default function NotFound() {
  return (
    <div className="d-flex align-items-center justify-content-center min-vh-100 bg-light">
      <div className="text-center">
        <div className="display-1 fw-bold text-danger mb-3">404</div>
        <h1 className="display-6 mb-3">Page Not Found</h1>
        <p className="lead text-muted mb-4">
          Sorry, the page you're looking for doesn't exist or has been moved.
        </p>
        <Link href="/" className="btn btn-primary btn-lg">
          Back to Home
        </Link>
      </div>
    </div>
  );
}
