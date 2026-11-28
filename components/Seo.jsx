import Head from "next/head";
import { profile, site } from "../data/profile";

/**
 * Per-page <head> tags: title, description, canonical URL, Open Graph and Twitter cards,
 * plus optional JSON-LD objects.
 */
export default function Seo({
  title,
  description = site.description,
  path = "/",
  image = site.image,
  noindex = false,
  jsonLd = [],
}) {
  const fullTitle = title ? `${title} | ${profile.name}` : site.title;
  const url = `${site.url}${path}`;
  const imageUrl = image.startsWith("http") ? image : `${site.url}${image}`;

  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      {noindex && <meta name="robots" content="noindex, nofollow" />}

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={profile.name} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={imageUrl} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />

      {jsonLd.map((data, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
      ))}
    </Head>
  );
}
