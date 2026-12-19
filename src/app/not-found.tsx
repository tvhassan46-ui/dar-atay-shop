import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-5 py-24 text-center">
      <p className="text-[0.65rem] uppercase tracking-brand text-brass">
        404
      </p>
      <h1 className="mt-3 font-serif text-3xl text-green">
        This page is not here
      </h1>
      <p className="mt-3 text-sm text-ink/60">
        The page may have moved. Go back to the shop to see all pieces.
      </p>
      <Link
        href="/"
        className="mt-7 inline-flex rounded-full bg-green px-6 py-3 text-sm font-semibold text-sand transition hover:bg-green-deep"
      >
        Back to shop
      </Link>
    </div>
  );
}
