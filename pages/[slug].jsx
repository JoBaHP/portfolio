import Image from "next/image";
import Link from "next/link";
import { FaGithub } from "react-icons/fa";
import { HiOutlineExternalLink } from "react-icons/hi";
import { RiRadioButtonFill } from "react-icons/ri";
import Seo from "../components/Seo";
import { projects } from "../data/profile";

// One template for every project; each slug is pre-rendered at its old top-level URL (e.g. /restaurant).
export function getStaticPaths() {
  return { paths: projects.map(({ slug }) => ({ params: { slug } })), fallback: false };
}

export function getStaticProps({ params }) {
  const index = projects.findIndex((p) => p.slug === params.slug);
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  return {
    props: {
      project: projects[index],
      prev: { slug: prev.slug, title: prev.title },
      next: { slug: next.slug, title: next.title },
    },
  };
}

export default function ProjectPage({ project, prev, next }) {
  const { slug, title, subtitle, summary, overview, highlights, tech, image, illustrative, demo, code, category } =
    project;

  return (
    <>
      <Seo title={title} description={summary} path={`/${slug}`} image={illustrative ? undefined : image} />

      <article className="mx-auto w-full max-w-310 px-4 pt-32 pb-16">
        <Link
          href="/#projects"
          className="text-sm font-semibold text-brand underline-offset-4 hover:underline dark:text-brand-2"
        >
          ← All projects
        </Link>
        <p className="eyebrow mt-6">{category === "ServiceNow" ? "ServiceNow case study" : "Web project"}</p>
        <h1 className="mt-2 text-4xl sm:text-5xl">{title}</h1>
        <p className="mt-3 text-xl font-medium text-gray-700 dark:text-gray-200">{subtitle}</p>

        <figure className="card mt-10 overflow-hidden">
          <div className="relative aspect-video">
            <Image
              src={image}
              alt={illustrative ? `Illustrative mock-up for ${title}` : `Screenshot of ${title}`}
              fill
              priority
              sizes="(min-width: 1240px) 1240px, 100vw"
              className="object-cover object-top"
            />
          </div>
          {illustrative && (
            <figcaption className="px-6 py-3 text-sm text-gray-500 dark:text-gray-400">
              {category === "ServiceNow"
                ? "Illustrative mock-up. The real portals are client work under NDA."
                : "Illustrative mock-up. The app is private to its residents."}
            </figcaption>
          )}
        </figure>

        <div className="mt-12 grid gap-10 md:grid-cols-3">
          <div className="md:col-span-2">
            <h2 className="text-2xl sm:text-3xl">Overview</h2>
            <p className="mt-4 text-lg leading-relaxed">{overview}</p>

            <h2 className="mt-10 text-2xl sm:text-3xl">{category === "ServiceNow" ? "What I built" : "Highlights"}</h2>
            <ul className="mt-4 list-disc space-y-3 pl-5 text-lg marker:text-brand dark:marker:text-brand-2">
              {highlights.map((item) => (
                <li key={item} className="text-gray-600 dark:text-gray-300">
                  {item}
                </li>
              ))}
            </ul>

            {(demo || code) && (
              <div className="mt-10 flex flex-wrap gap-4">
                {demo && (
                  <a href={demo} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                    <HiOutlineExternalLink size={18} aria-hidden="true" />
                    Live demo
                  </a>
                )}
                {code && (
                  <a href={code} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                    <FaGithub size={18} aria-hidden="true" />
                    Source code
                  </a>
                )}
              </div>
            )}
          </div>

          <aside className="card h-fit p-6">
            <h2 className="text-center text-lg">Technologies</h2>
            <ul className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-1">
              {tech.map((t) => (
                <li key={t} className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                  <RiRadioButtonFill className="shrink-0 text-brand dark:text-brand-2" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
          </aside>
        </div>

        <nav
          aria-label="More projects"
          className="mt-16 flex flex-col justify-between gap-4 border-t border-gray-300 pt-8 sm:flex-row dark:border-gray-700"
        >
          <Link href={`/${prev.slug}`} className="group">
            <span className="text-sm text-gray-500 dark:text-gray-400">← Previous</span>
            <span className="block font-semibold text-gray-800 group-hover:text-brand dark:text-gray-100 dark:group-hover:text-brand-2">
              {prev.title}
            </span>
          </Link>
          <Link href={`/${next.slug}`} className="group sm:text-right">
            <span className="text-sm text-gray-500 dark:text-gray-400">Next →</span>
            <span className="block font-semibold text-gray-800 group-hover:text-brand dark:text-gray-100 dark:group-hover:text-brand-2">
              {next.title}
            </span>
          </Link>
        </nav>
      </article>
    </>
  );
}
