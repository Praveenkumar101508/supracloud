import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-24">
      <h1 className="text-4xl font-bold tracking-tight text-ink">Page not found</h1>
      <p className="mt-4 text-xl text-muted">
        This page does not exist. It may have been part of our old website, which has been removed.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex min-h-12 items-center rounded-xl bg-teal px-6 py-3 text-lg font-semibold text-white hover:bg-ink"
      >
        Go to the home page
      </Link>
    </section>
  );
}
