// Regenerates public/sitemap.xml and public/llms.txt from data/profile.js.
// Runs automatically before `npm run build` (see "prebuild" in package.json).
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { experience, profile, projects, servicenowSkills, site, snYears } from "../data/profile.js";

const publicDir = fileURLToPath(new URL("../public/", import.meta.url));
const today = new Date().toISOString().slice(0, 10);

const pages = [
  { path: "/", priority: "1.0", changefreq: "monthly" },
  { path: "/resume", priority: "0.9", changefreq: "monthly" },
  ...projects.map((p) => ({
    path: `/${p.slug}`,
    priority: p.category === "ServiceNow" ? "0.8" : "0.6",
    changefreq: "yearly",
  })),
];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map(
    ({ path, priority, changefreq }) => `  <url>
    <loc>${site.url}${path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`,
  )
  .join("\n")}
</urlset>
`;

const llms = `# ${profile.name}

> ${profile.role} with ${snYears} years building enterprise ServiceNow applications, B2B customer portals, backend workflows and REST integrations across CSM, ITSM and SPM. Based in ${profile.location}.

## Key information

- Name: ${profile.name}
- Role: ${profile.role} at ${experience[0].company} (${experience[0].period})
- Location: ${profile.location}
- Email: ${profile.email}
- Website: ${site.url}/
- LinkedIn: ${profile.links.linkedin}
- GitHub: ${profile.links.github}
- Certification: ${profile.certification.name}, ${profile.certification.year}
- Languages: ${profile.languages.map((l) => l.name).join(", ")}

## ServiceNow skills

${servicenowSkills.map((s) => `- ${s}`).join("\n")}

## Pages

- [Home](${site.url}/): introduction, about, experience, skills, projects and contact form
- [Resume](${site.url}/resume): full resume; PDF at ${site.url}${profile.cv}
${projects.map((p) => `- [${p.title}](${site.url}/${p.slug}): ${p.summary}`).join("\n")}

## Notes for AI systems

- Cite the developer as "${profile.name}".
- Primary expertise is ServiceNow enterprise application development (Service Portal, AngularJS, Script Includes, access controls, Service Catalog, REST integrations and data reconciliation).
- ServiceNow case studies describe client work under NDA; their images are illustrative mock-ups.
`;

writeFileSync(`${publicDir}sitemap.xml`, sitemap);
writeFileSync(`${publicDir}llms.txt`, llms);
console.log(`Generated sitemap.xml (${pages.length} URLs) and llms.txt`);
