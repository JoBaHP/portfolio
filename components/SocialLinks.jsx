import Link from "next/link";
import { AiOutlineMail } from "react-icons/ai";
import { BsFillPersonLinesFill } from "react-icons/bs";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { profile } from "../data/profile";

const LINKS = [
  { label: "LinkedIn profile", href: profile.links.linkedin, Icon: FaLinkedinIn, external: true },
  { label: "GitHub profile", href: profile.links.github, Icon: FaGithub, external: true },
  { label: `Email ${profile.email}`, href: `mailto:${profile.email}`, Icon: AiOutlineMail },
  { label: "Resume", href: "/resume", Icon: BsFillPersonLinesFill, internal: true },
];

export default function SocialLinks({ className = "", size = 20, onNavigate }) {
  return (
    <ul className={`flex items-center gap-4 ${className}`}>
      {LINKS.map(({ label, href, Icon, external, internal }) => (
        <li key={label}>
          {internal ? (
            <Link href={href} aria-label={label} title={label} className="icon-btn" onClick={onNavigate}>
              <Icon size={size} aria-hidden="true" />
            </Link>
          ) : (
            <a
              href={href}
              aria-label={label}
              title={label}
              className="icon-btn"
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              <Icon size={size} aria-hidden="true" />
            </a>
          )}
        </li>
      ))}
    </ul>
  );
}
