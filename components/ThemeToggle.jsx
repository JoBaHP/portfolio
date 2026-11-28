import { useTheme } from "next-themes";
import { BsFillMoonStarsFill, BsFillSunFill } from "react-icons/bs";
import useHydrated from "../lib/useHydrated";

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  // The stored theme is only known on the client, so render a placeholder until hydration.
  const hydrated = useHydrated();

  if (!hydrated) {
    return <span className="inline-block size-10" aria-hidden="true" />;
  }

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      title={isDark ? "Light theme" : "Dark theme"}
      className="inline-flex size-10 items-center justify-center rounded-full bg-white text-brand shadow-md shadow-gray-400/50 transition hover:scale-110 dark:bg-card-dark dark:text-brand-2 dark:shadow-black/50"
    >
      {isDark ? <BsFillSunFill size={18} aria-hidden="true" /> : <BsFillMoonStarsFill size={18} aria-hidden="true" />}
    </button>
  );
}
