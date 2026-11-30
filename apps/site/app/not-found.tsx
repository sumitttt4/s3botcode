import Link from "next/link";

export default function NotFound() {
  return (
    <main className="missing">
      <h1>Nothing here.</h1>
      <p>
        <Link href="/">Back to S3botcode</Link>
      </p>
    </main>
  );
}
