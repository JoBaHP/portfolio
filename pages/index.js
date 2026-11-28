import About from "../components/About";
import Contact from "../components/Contact";
import Experience from "../components/Experience";
import Header from "../components/Header";
import Projects from "../components/Projects";
import Seo from "../components/Seo";
import Skills from "../components/Skills";
import { experience, profile, servicenowSkills, site } from "../data/profile";

const personId = `${site.url}/#person`;

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: `${profile.name} – Portfolio`,
    url: `${site.url}/`,
    description: site.description,
    author: { "@id": personId },
  },
  {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: `${site.url}/`,
    mainEntity: {
      "@type": "Person",
      "@id": personId,
      name: profile.name,
      url: `${site.url}/`,
      image: `${site.url}${site.image}`,
      jobTitle: profile.role,
      email: `mailto:${profile.email}`,
      worksFor: { "@type": "Organization", name: experience[0].company },
      address: { "@type": "PostalAddress", addressLocality: "Novi Sad", addressCountry: "RS" },
      sameAs: [profile.links.linkedin, profile.links.github],
      knowsLanguage: ["sr", "en", "es"],
      knowsAbout: ["ServiceNow", ...servicenowSkills, "JavaScript", "TypeScript", "React", "Next.js", "Node.js"],
      hasCredential: {
        "@type": "EducationalOccupationalCredential",
        name: profile.certification.name,
        credentialCategory: "certification",
        recognizedBy: { "@type": "Organization", name: profile.certification.issuer },
      },
    },
  },
];

export default function Home() {
  return (
    <>
      <Seo path="/" jsonLd={jsonLd} />
      <Header />
      <About />
      <Experience />
      <Skills />
      <Projects />
      <Contact />
    </>
  );
}
