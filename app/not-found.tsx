import Link from "next/link";
export default function NotFound() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-32">
      <p className="font-mono text-accent">404</p>
      <h1 className="mt-3 text-3xl font-semibold">This page doesn&apos;t exist.</h1>
      <Link href="/" className="link mt-6 inline-block">Back to the home page</Link>
    </div>
  );
}
