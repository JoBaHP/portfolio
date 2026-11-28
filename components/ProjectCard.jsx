import Image from "next/image";
import Link from "next/link";

export default function ProjectCard({ project }) {
  const { slug, title, subtitle, summary, image, category } = project;

  return (
    <article className="group card relative flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-brand/30 focus-within:ring-2 focus-within:ring-brand dark:focus-within:ring-brand-2">
      <div className="relative aspect-video overflow-hidden bg-gray-200 dark:bg-gray-800">
        <Image
          src={image}
          alt=""
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover object-top transition duration-500 group-hover:scale-105"
        />
        <span className="absolute top-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-bold tracking-wide text-brand uppercase shadow dark:bg-night/80 dark:text-brand-2">
          {category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl">
          <Link href={`/${slug}`} className="after:absolute after:inset-0 focus-visible:outline-hidden">
            {title}
          </Link>
        </h3>
        <p className="mt-1 text-sm font-medium text-brand dark:text-brand-2">{subtitle}</p>
        <p className="mt-3 flex-1">{summary}</p>
        <span className="mt-4 text-sm font-semibold text-gray-800 group-hover:text-brand dark:text-gray-100 dark:group-hover:text-brand-2">
          Read more →
        </span>
      </div>
    </article>
  );
}
