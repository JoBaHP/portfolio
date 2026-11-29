import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { AiOutlineClose, AiOutlineMenu } from "react-icons/ai";
import SocialLinks from "./SocialLinks";
import ThemeToggle from "./ThemeToggle";

const NAV_ITEMS = [
  { href: "/#about", label: "About" },
  { href: "/#experience", label: "Experience" },
  { href: "/#skills", label: "Skills" },
  { href: "/#projects", label: "Projects" },
  { href: "/resume", label: "Resume" },
  { href: "/#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY >= 90);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the drawer on navigation (including same-page hash links).
  useEffect(() => {
    const close = () => setOpen(false);
    router.events.on("routeChangeStart", close);
    router.events.on("hashChangeStart", close);
    return () => {
      router.events.off("routeChangeStart", close);
      router.events.off("hashChangeStart", close);
    };
  }, [router.events]);

  // Escape closes the drawer; lock page scroll while it is open.
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 h-20 bg-surface/90 backdrop-blur transition-shadow duration-300 dark:bg-night/90 ${
          scrolled ? "shadow-lg shadow-gray-400/30 dark:shadow-black/60" : ""
        }`}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-brand"
        >
          Skip to content
        </a>
        <nav aria-label="Main" className="mx-auto flex h-full max-w-350 items-center justify-between px-4">
          {/* The name is the link text at every width (visually hidden on phones), so the accessible name always
              matches what's shown; the monogram is decorative. */}
          <Link href="/" className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="grid size-10 place-items-center rounded-xl bg-linear-to-br from-brand to-brand-2 text-sm font-extrabold text-white shadow-md shadow-brand/30"
            >
              JR
            </span>
            <span className="sr-only font-bold tracking-wide text-gray-800 sm:not-sr-only dark:text-gray-100">
              Jovan Raosavljevic
            </span>
          </Link>

          <div className="flex items-center gap-4">
            <ul className="hidden items-center gap-8 text-sm font-medium tracking-wide uppercase md:flex">
              {NAV_ITEMS.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="border-b-2 border-transparent py-1 text-gray-700 transition-colors hover:border-brand hover:text-brand dark:text-gray-200 dark:hover:border-brand-2 dark:hover:text-brand-2"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
            <ThemeToggle />
            <button
              type="button"
              className="inline-flex size-10 items-center justify-center rounded-full text-gray-800 md:hidden dark:text-gray-100"
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(true)}
            >
              <AiOutlineMenu size={24} aria-hidden="true" />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile drawer: kept outside <header>, whose backdrop-filter would trap fixed children. */}
      <div
        className={`fixed inset-0 z-50 bg-black/70 transition-opacity duration-300 md:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        inert={!open}
        className={`fixed top-0 left-0 z-50 flex h-dvh w-[80%] max-w-sm flex-col bg-surface p-8 shadow-2xl transition-transform duration-500 ease-in-out md:hidden dark:bg-card-dark ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between">
          <span className="font-bold text-gray-800 dark:text-gray-100">Jovan Raosavljevic</span>
          <button type="button" className="icon-btn p-3" aria-label="Close menu" onClick={() => setOpen(false)}>
            <AiOutlineClose aria-hidden="true" />
          </button>
        </div>
        <ul className="mt-10 flex flex-col gap-2 text-sm font-medium tracking-wide uppercase">
          {NAV_ITEMS.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                onClick={() => setOpen(false)}
                className="block py-3 text-gray-800 hover:text-brand dark:text-gray-100 dark:hover:text-brand-2"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-auto">
          <p className="eyebrow text-base">Let&apos;s connect</p>
          <SocialLinks className="mt-4" size={18} onNavigate={() => setOpen(false)} />
        </div>
      </div>
    </>
  );
}
