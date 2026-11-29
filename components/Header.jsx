import Link from "next/link";
import { HiOutlineDocumentDownload } from "react-icons/hi";
import { profile, snYears } from "../data/profile";
import SocialLinks from "./SocialLinks";

export default function Header() {
  return (
    <section id="home" className="flex min-h-svh items-center pt-20 text-center">
      <div className="mx-auto w-full max-w-310 px-4">
        <p className="eyebrow animate-fade-in-up">
          {profile.role} · {profile.location}
        </p>
        <h1 className="mt-4 animate-fade-in-up text-gray-700 dark:text-gray-200">
          Hi, I&apos;m <span className="text-brand dark:text-brand-2">{profile.firstName}</span>
        </h1>
        <p className="mt-4 animate-fade-in-up text-2xl font-bold text-gray-700 sm:text-3xl dark:text-gray-200">
          I build customer portals on ServiceNow.
        </p>
        <p className="mx-auto mt-6 max-w-2xl animate-fade-in-up text-lg">
          {snYears} years at {profile.employer} building customer portals across CSM, ITSM and SPM: Service Portal
          widgets, AngularJS directives, Service Catalog experiences and integrations for managed IT, telecoms and cloud
          providers. I build full-stack web apps with React and Next.js on the side.
        </p>
        <div className="mt-10 flex animate-fade-in-up flex-col items-center justify-center gap-4 sm:flex-row">
          <Link href="/#projects" className="btn btn-primary w-full sm:w-auto">
            View my work
          </Link>
          <a href={profile.cv} target="_blank" rel="noopener noreferrer" className="btn btn-secondary w-full sm:w-auto">
            <HiOutlineDocumentDownload size={18} aria-hidden="true" />
            Download CV
          </a>
        </div>
        <SocialLinks className="mt-10 animate-fade-in-up justify-center" />
      </div>
    </section>
  );
}
