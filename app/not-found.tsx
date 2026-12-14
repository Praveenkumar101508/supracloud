import Link from "next/link";

export default function NotFound() {
  return (
    <section style={{ backgroundColor: "#0A192F" }} className="py-28 text-center">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="inline-block mb-4 text-xs font-semibold tracking-widest uppercase text-emerald-400 border border-emerald-700 rounded-full px-3 py-1">
          404
        </p>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white">Page not found</h1>
        <p className="mt-4 text-slate-300 text-lg">
          This page does not exist. It may have been moved or removed.
        </p>
        <Link
          href="/"
          className="inline-block mt-8 px-8 py-3.5 rounded-md text-base font-semibold text-white bg-emerald-500 hover:bg-emerald-600 transition-colors"
        >
          Go to the home page
        </Link>
      </div>
    </section>
  );
}
