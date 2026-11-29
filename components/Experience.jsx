import { HiOutlineAcademicCap, HiOutlineBadgeCheck } from "react-icons/hi";
import { education, experience, profile } from "../data/profile";
import Highlight, { highlightKey } from "./Highlight";

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="section">
      <p className="eyebrow">Experience</p>
      <h2 id="experience-title" className="py-4">
        Where I&apos;ve worked
      </h2>

      <div className="mt-6 grid gap-10 lg:grid-cols-3">
        <ol className="relative space-y-10 border-l-2 border-brand/30 pl-8 lg:col-span-2 dark:border-brand-2/30">
          {experience.map((job) => (
            <li key={`${job.company}-${job.period}`} className="relative">
              <span
                className="absolute top-2 -left-[41px] size-4 rounded-full border-4 border-surface bg-brand dark:border-night dark:bg-brand-2"
                aria-hidden="true"
              />
              <article className="card p-6">
                <p className="text-sm font-semibold tracking-wide text-brand uppercase dark:text-brand-2">
                  {job.period}
                </p>
                <h3 className="mt-1 text-xl">{job.role}</h3>
                <p className="font-medium text-gray-700 dark:text-gray-200">
                  {job.company}
                  {job.location && <span className="text-gray-500 dark:text-gray-400"> · {job.location}</span>}
                </p>
                <p className="mt-3">{job.summary}</p>
                <ul className="mt-3 list-disc space-y-2 pl-5 marker:text-brand dark:marker:text-brand-2">
                  {job.highlights.map((item) => (
                    <li key={highlightKey(item)} className="text-gray-600 dark:text-gray-300">
                      <Highlight item={item} />
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ol>

        <aside className="space-y-6">
          <div className="card p-6">
            <h3 className="flex items-center gap-2 text-lg">
              <HiOutlineBadgeCheck className="text-brand dark:text-brand-2" size={24} aria-hidden="true" />
              Certification
            </h3>
            <p className="mt-3 font-semibold text-gray-800 dark:text-gray-100">{profile.certification.name}</p>
            <p className="text-sm">
              {profile.certification.issuer} · {profile.certification.year}
            </p>
          </div>
          <div className="card p-6">
            <h3 className="flex items-center gap-2 text-lg">
              <HiOutlineAcademicCap className="text-brand dark:text-brand-2" size={24} aria-hidden="true" />
              Courses
            </h3>
            <ul className="mt-3 space-y-3">
              {education.map((course) => (
                <li key={course.title}>
                  <p className="font-semibold text-gray-800 dark:text-gray-100">{course.title}</p>
                  <p className="text-sm">
                    {course.school} · {course.year}
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <div className="card p-6">
            <h3 className="text-lg">Languages</h3>
            <ul className="mt-3 space-y-1">
              {profile.languages.map((lang) => (
                <li key={lang.name} className="text-gray-600 dark:text-gray-300">
                  <span className="font-semibold text-gray-800 dark:text-gray-100">{lang.name}</span>
                  {lang.level && ` · ${lang.level}`}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
}
