import Link from "next/link";
import { HiOutlineChevronDoubleUp } from "react-icons/hi";
import { profile } from "../data/profile";

export default function Footer() {
  return (
    <footer className="mx-auto flex w-full max-w-310 flex-col items-center gap-6 px-4 pt-4 pb-12">
      <Link href="/#home" aria-label="Back to top" className="icon-btn text-brand dark:text-brand-2">
        <HiOutlineChevronDoubleUp size={32} aria-hidden="true" />
      </Link>
      <p className="text-center text-sm">
        © {new Date().getFullYear()} {profile.name} · Built with Next.js and Tailwind CSS
      </p>
    </footer>
  );
}
