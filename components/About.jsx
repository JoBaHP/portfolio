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
            I&apos;m a ServiceNow developer at {profile.employer}. For the past {snYears} years I&apos;ve built
            self-service portals for the business customers of managed IT, telecoms and cloud providers, across Customer
            Service Management, IT Service Management and Strategic Portfolio Management: cases, incidents, problems,
            changes, requests, demands, projects and time cards. Most of my work lives in Service Portal: custom
            widgets, reusable AngularJS directives, record producers, decision trees, integrations with the tools those
            customers already use, and the Script Includes and ACLs that keep each customer account&apos;s data
            separate.
          </p>
          <p>
            I care about the details users notice: fast, accessible interfaces that work with a keyboard and a screen
            reader, and themes that match each client&apos;s brand. I&apos;m a ServiceNow Certified System
            Administrator.
          </p>
          <p>
            I came to software from a different direction. I spent years as a sports professional for international
            companies, including four years on Royal Caribbean cruise ships. In 2019 I started editing the HTML and CSS
            of a small business website I ran, and those few edits turned into a love for programming. I studied Java at
            FTN Informatika in Novi Sad, freelanced building React and Next.js sites, and joined POPX in 2022.
          </p>
          <p>
            Outside work I still build full-stack apps with Next.js, TypeScript and PostgreSQL. I speak Serbian, English
            and Spanish.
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
