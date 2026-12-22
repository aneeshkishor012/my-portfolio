export default function NotFound() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-32">
      <p className="font-mono text-accent">404</p>
      <h1 className="mt-3 text-3xl font-semibold">This page doesn't exist.</h1>
      <a href="/" className="link mt-6 inline-block">Back to the home page</a>
    </div>
  );
}
