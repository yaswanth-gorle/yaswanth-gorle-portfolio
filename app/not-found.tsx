import Link from "next/link";
import { ArrowLeftIcon } from "@/components/Icons";

export default function NotFound() {
  return (
    <main className="notfound">
      <p className="mono-index">404</p>
      <h1>Page not found</h1>
      <p className="muted" style={{ fontSize: "1.02rem" }}>
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link className="btn btn-primary" href="/">
        <ArrowLeftIcon width={16} height={16} />
        <span>Back to home</span>
      </Link>
    </main>
  );
}
