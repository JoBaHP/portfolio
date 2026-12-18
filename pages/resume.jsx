import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { AiOutlineMail } from "react-icons/ai";
import { HiOutlineDocumentDownload } from "react-icons/hi";
import Seo from "../components/Seo";
import { education, experience, profile, servicenowSkillGroups, snYears } from "../data/profile";
import Highlight, { highlightKey } from "../components/Highlight";

const WEB_SKILLS = [
  "JavaScript",
  "TypeScript",
  "AngularJS",
  "React",
  "Next.js",
  "Node.js",
  "HTML5",
  "CSS3 / SASS",
  "Tailwind CSS",
  "Bootstrap",
  "jQuery",
  "PostgreSQL",
  "MySQL",
  "MongoDB",
  "REST APIs",
  "Git",
];

function Section({ title, children }) {
  return (
    <section className="mt-12">
      <h2 className="border-b-2 border-brand/30 pb-2 text-2xl dark:border-brand-2/30">{title}</h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}

export default function Resume() {
  return (
    <>
      <Seo
        title="Resume"
        path="/resume"
        description={`Resume of ${profile.name}, ServiceNow developer with ${snYears} years building customer-service portals, Service Catalog experiences and integrations.`}
      />

      <div className="mx-auto w-full max-w-240 px-4 pt-32 pb-16">
        <h1 className="sr-only">Resume</h1>
        <header className="card flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-3xl font-bold text-gray-800 dark:text-gray-100">{profile.name}</p>
            <p className="mt-1 text-lg font-medium text-brand dark:text-brand-2">{profile.role}</p>
            <p className="mt-1 text-sm">{profile.location}</p>
          </div>
          <ul className="flex flex-wrap gap-3">
            <li>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="icon-btn p-3"
              >
                <FaLinkedinIn size={18} aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="icon-btn p-3"
              >
                <FaGithub size={18} aria-hidden="true" />
              </a>
            </li>
            <li>
              <a href={`mailto:${profile.email}`} aria-label={`Email ${profile.email}`} className="icon-btn p-3">
                <AiOutlineMail size={18} aria-hidden="true" />
              </a>
            </li>
          </ul>
        </header>

        <p className="mt-10 text-lg leading-relaxed">
          Senior ServiceNow Portal Developer with {snYears} years of experience building enterprise B2B applications for managed IT, telecoms and cloud providers. Experienced across CSM, ITSM and SPM, with hands-on front-end and back-end development using JavaScript, AngularJS, Service Portal widgets, Script Includes, Business Rules, ACLs and Flow Designer. Practical REST integration experience includes API-key authenticated billing requests, paginated API consumption, JSON processing, external account mapping and data reconciliation. Background in full-stack development with React, Next.js and Node.js.
        </p>

        <Section title="Experience">
          <ol className="space-y-10">
            {experience.map((job) => (
              <li key={`${job.company}-${job.period}`}>
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                  <h3 className="text-xl">
                    {job.role} <span className="font-medium text-gray-600 dark:text-gray-300">· {job.company}</span>
                  </h3>
                  <p className="text-sm font-semibold text-brand dark:text-brand-2">{job.period}</p>
                </div>
                <ul className="mt-3 list-disc space-y-2 pl-5 marker:text-brand dark:marker:text-brand-2">
                  {job.highlights.map((item) => (
                    <li key={highlightKey(item)} className="text-gray-600 dark:text-gray-300">
                      <Highlight item={item} />
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </Section>

        <Section title="Skills">
          {servicenowSkillGroups.map((group, i) => (
            <div key={group.title} className={i ? "mt-6" : ""}>
              <h3 className="text-lg">{group.title}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {group.items.map((s) => (
                  <li key={s} className="chip">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <h3 className="mt-6 text-lg">Web development</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {WEB_SKILLS.map((s) => (
              <li key={s} className="chip">
                {s}
              </li>
            ))}
          </ul>
        </Section>

        <div className="grid gap-x-10 sm:grid-cols-2">
          <Section title="Certification">
            <p className="font-semibold text-gray-800 dark:text-gray-100">{profile.certification.name}</p>
            <p className="text-sm">
              {profile.certification.issuer} · {profile.certification.year}
            </p>
          </Section>
          <Section title="Courses">
            <ul className="space-y-3">
              {education.map((c) => (
                <li key={c.title}>
                  <p className="font-semibold text-gray-800 dark:text-gray-100">{c.title}</p>
                  <p className="text-sm">
                    {c.school} · {c.year}
                  </p>
                </li>
              ))}
            </ul>
          </Section>
        </div>

        <Section title="Languages">
          <p>{profile.languages.map((l) => (l.level ? `${l.name} (${l.level.toLowerCase()})` : l.name)).join(" · ")}</p>
        </Section>

        <a href={profile.cv} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-12 w-full py-4">
          <HiOutlineDocumentDownload size={20} aria-hidden="true" />
          Download PDF
        </a>
      </div>
    </>
  );
}
