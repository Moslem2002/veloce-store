export default function NotFound() {
  return (
    <section className="max-w-6xl mx-auto px-4 py-20 text-center">
      <p className="text-sm font-semibold text-danger">404</p>
      <h1 className="mt-2 text-3xl font-bold text-ink">Page Not Found</h1>
      <p className="mt-2 text-muted">
        The route you requested does not exist in Veloce Store.
      </p>
    </section>
  );
}
