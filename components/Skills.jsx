import Image from "next/image";
import { servicenowSkillGroups, techSkills } from "../data/profile";

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="section">
      <p className="eyebrow">Skills</p>
      <h2 id="skills-title" className="py-4">
        What I work with
      </h2>

      <h3 className="mt-4 text-xl">ServiceNow</h3>
      <div className="mt-4 grid gap-6 md:grid-cols-2 lg:grid-cols-6">
        {servicenowSkillGroups.map((group, i, groups) => (
          <div
            key={group.title}
            className={`card p-6 ${i < 2 ? "lg:col-span-3" : "lg:col-span-2"} ${
              i === groups.length - 1 ? "md:col-span-2" : ""
            }`}
          >
            <h4 className="text-lg">{group.title}</h4>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <li key={skill} className="chip">
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <h3 className="mt-12 text-xl">Technologies</h3>
      <ul className="mt-4 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
        {techSkills.map(({ name, icon }) => (
          <li
            key={name}
            className="card flex flex-col items-center gap-3 border-2 border-transparent p-4 text-center sm:flex-row sm:gap-4 sm:p-5 sm:text-left transition duration-300 hover:scale-[1.03] hover:border-brand hover:shadow-brand/30"
          >
            <span className="grid size-14 shrink-0 place-items-center rounded-full bg-white p-2 dark:bg-gray-100">
              <Image src={`/assets/skills/${icon}`} width={44} height={44} alt="" className="size-11 object-contain" />
            </span>
            <span className="font-bold text-gray-800 dark:text-gray-100">{name}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
