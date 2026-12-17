import Link from "next/link";
import { routes } from "@/data/navigation";

export default function NotFound() {
  return (
    <section className="grid-paper">
      <div className="wrap py-28 lg:py-40">
        <p className="kicker">Error 404</p>
        <h1 className="display">This page doesn&apos;t exist.</h1>
        <p className="lede mt-6">
          The link may be old or mistyped. Start again from the home page.
        </p>
        <Link href={routes.home} className="btn btn-primary mt-9">
          Go to the home page
        </Link>
      </div>
    </section>
  );
}
