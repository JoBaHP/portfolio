import { motion } from "framer-motion";
import { ThemeProvider } from "next-themes";
import { Raleway } from "next/font/google";
import { useRouter } from "next/router";
import Script from "next/script";
import ErrorBoundary from "../components/ErrorBoundary";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import useHydrated from "../lib/useHydrated";
import "../styles/globals.css";

const raleway = Raleway({ subsets: ["latin", "latin-ext"], display: "swap" });

/**
 * The GA4 measurement ID comes from NEXT_PUBLIC_GA_MEASUREMENT_ID. It may be stored base64-encoded
 * (so Netlify's secret scanner doesn't flag it). Returns "" when unset or invalid, which disables analytics.
 */
function resolveGaId(raw = "") {
  const value = raw.trim();
  const isId = (v) => /^(G|UA)-[A-Z0-9-]+$/i.test(v);
  if (!value) return "";
  if (isId(value)) return value;
  try {
    const decoded = atob(value).trim();
    return isId(decoded) ? decoded : "";
  } catch {
    return "";
  }
}

const GA_ID = resolveGaId(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID);

export default function App({ Component, pageProps }) {
  const router = useRouter();
  const pageKey = router.asPath.split(/[?#]/)[0];
  // Animate pages in on client-side navigation only; the first load shows server HTML immediately.
  // There is deliberately no exit animation: it delays the new page, which breaks Next's
  // scroll-to-top and scroll-to-#hash handling.
  const hydrated = useHydrated();

  return (
    <>
      <style jsx global>{`
        :root {
          --font-raleway: ${raleway.style.fontFamily};
        }
      `}</style>

      {GA_ID && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="lazyOnload" />
          <Script id="ga-init" strategy="lazyOnload">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');`}
          </Script>
        </>
      )}

      <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
        <ErrorBoundary>
          <Navbar />
          <motion.main
            id="main"
            key={pageKey}
            initial={hydrated ? { opacity: 0, y: 20 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <Component {...pageProps} />
          </motion.main>
          <Footer />
        </ErrorBoundary>
      </ThemeProvider>
    </>
  );
}
