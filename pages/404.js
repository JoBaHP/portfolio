import Link from "next/link";
import Seo from "../components/Seo";

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found" description="This page doesn't exist." path="/404" noindex />
      <section className="flex min-h-[80svh] items-center justify-center px-4 pt-20 text-center">
        <div className="max-w-xl">
          <p className="text-8xl font-bold text-brand sm:text-9xl dark:text-brand-2">404</p>
          <h1 className="mt-4 text-3xl sm:text-4xl">Page not found</h1>
          <p className="mt-4 text-lg">The page you&apos;re looking for doesn&apos;t exist or has been moved.</p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/" className="btn btn-primary w-full sm:w-auto">
              Go home
            </Link>
            <Link href="/#projects" className="btn btn-secondary w-full sm:w-auto">
              View projects
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
