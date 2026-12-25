import Link from "next/link";

export default function NotFound() {
  return (
    <section className="bg-near-black pt-40 pb-28 text-ivory">
      <div className="site-wrap">
        <p className="label">Not found</p>
        <h1 className="display mt-5 text-5xl md:text-7xl">This page is not in the archive.</h1>
        <Link href="/" className="btn btn-line mt-10 text-ivory">
          Return to the laboratory →
        </Link>
      </div>
    </section>
  );
}
