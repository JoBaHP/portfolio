import Link from "next/link";
import { profile, snYears } from "../data/profile";

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section grid items-center gap-12 md:grid-cols-3">
      <div className="md:col-span-2">
        <p className="eyebrow">About</p>
        <h2 id="about-title" className="py-4">
          Who I am
        </h2>
        <div className="space-y-4 text-lg leading-relaxed">
          <p>
            I&apos;m a Senior ServiceNow Portal Developer at {profile.employer}, with {snYears} years of experience building and supporting enterprise B2B applications for managed IT, telecoms and cloud providers. My work spans front-end and back-end development across Customer Service Management, IT Service Management and Strategic Portfolio Management: customer portals, cases, incidents, problems, changes, requests, demands, projects and time cards. I build custom Service Portal widgets, reusable AngularJS components, Script Includes and platform logic, and work with ACLs and domain-aware data access to keep customer information properly separated.
          </p>
          <p>
            I also work with REST integrations and automation. Examples include retrieving invoice data from an external billing API using API-key authentication, consuming paginated service data, mapping external account identifiers, and reconciling external records against ServiceNow CMDB data. I focus on maintainable implementations, clear error handling and making the results useful to the people supporting the service. I&apos;m a ServiceNow Certified System Administrator.
          </p>
          <p>
            I came to software from a different direction. I spent years as a sports professional for international
            companies, including four years on Royal Caribbean cruise ships. In 2019 I started editing the HTML and CSS
            of a small business website I ran, and those few edits turned into a love for programming. I studied Java at
            FTN Informatika in Novi Sad, freelanced building React and Next.js sites, and joined POPX in 2022.
          </p>
          <p>
            Alongside my ServiceNow work, I build full-stack applications with Next.js, TypeScript and PostgreSQL. I&apos;m interested in the wider systems engineering space: integrations, workflow automation, SaaS platforms and the way business systems exchange reliable data. I speak Serbian, English and Spanish.
          </p>
        </div>
        <Link
          href="/#projects"
          className="mt-6 inline-block font-semibold text-brand underline-offset-4 hover:underline dark:text-brand-2"
        >
          See what I&apos;ve built →
        </Link>
      </div>
      <div className="card mx-auto max-w-sm p-4 transition duration-300 hover:scale-[1.03]">
        {/* Plain <img>: next/image can't emit a srcset while images.unoptimized is on (needed for the static export). */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/portrait.webp"
          srcSet="/assets/portrait-640.webp 640w, /assets/portrait.webp 800w"
          sizes="(min-width: 1280px) 340px, (min-width: 768px) 26vw, (min-width: 416px) 352px, calc(100vw - 64px)"
          alt="Portrait of Jovan Raosavljevic"
          className="h-auto w-full rounded-xl"
          width={600}
          height={800}
          loading="lazy"
          decoding="async"
        />
      </div>
    </section>
  );
}
