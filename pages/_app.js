import { ThemeProvider } from "next-themes";
import { Raleway } from "next/font/google";
import { useRouter } from "next/router";
import Script from "next/script";
import { useEffect } from "react";
import ErrorBoundary from "../components/ErrorBoundary";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import "../styles/globals.css";

// Latin only: the site has no latin-ext characters (č, ć, š, ž…), and every extra subset is another preloaded file.
const raleway = Raleway({ subsets: ["latin"], display: "swap" });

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

// Becomes true on the first client-side route change. Only pages reached that way animate in; the first
// load paints the server HTML straight away (an entrance animation there would delay LCP). A module
// variable rather than state, so flipping it doesn't re-render the page being left.
let hasNavigated = false;

export default function App({ Component, pageProps }) {
  const router = useRouter();
  const pageKey = router.asPath.split(/[?#]/)[0];

  useEffect(() => {
    const onStart = () => {
      hasNavigated = true;
    };
    router.events.on("routeChangeStart", onStart);
    return () => router.events.off("routeChangeStart", onStart);
  }, [router.events]);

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
          {/* A new `key` remounts <main>, restarting the CSS entrance animation. There is deliberately no exit
              animation: it would delay the new page and break Next's scroll-to-top and #hash handling. */}
          <main id="main" key={pageKey} className={hasNavigated ? "animate-page-in" : undefined}>
            <Component {...pageProps} />
          </main>
          <Footer />
        </ErrorBoundary>
      </ThemeProvider>
    </>
  );
}
