import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap section space-y-6">
      <p className="label">404</p>
      <h1 className="title">Page not found</h1>
      <Link className="inline-link" href="/">
        Return to the start
      </Link>
    </section>
  );
}
