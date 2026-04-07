"use client";

export default function Skills() {
  const skillGroups = [
    {
      title: "Programming Languages",
      skills: ["JavaScript", "HTML", "CSS"],
    },
    {
      title: "Technologies & Database",
      skills: ["Node.js", "REST APIs", "MySQL"],
    },
    {
      title: "Frameworks & Libraries",
      skills: ["React.js", "Next.js", "Express", "Redux", "Material UI"],
    },
    {
      title: "Tools & Methodologies",
      skills: [
        "Git",
        "NPM",
        "Postman",
        "Node-Cron",
        "ESLint",
        "GitLab",
        "GitLab CI/CD",
        "Agile (Scrum), JIRA",
        "Vercel",
      ],
    },
  ];

  return (
    <section id="skills" className="px-20 py-24 bg-[#020617] text-white">
      
      {/* TITLE */}
      <div className="mb-16">
        <p className="text-blue-400 text-sm border border-blue-500 inline-block px-4 py-1 rounded-full">
          TECHNICAL EXPERTISE
        </p>

        <h2 className="text-5xl font-bold mt-4">
          Core Technical Skills
        </h2>
      </div>

      {/* GRID */}
      <div className="grid md:grid-cols-4 gap-8">
        {skillGroups.map((group, index) => (
          <div
            key={index}
            className="p-6 rounded-2xl bg-[#0a0f1f] border border-blue-900 hover:border-blue-500 transition"
          >
            {/* LEFT BORDER LINE */}
            <div className="border-l-2 border-blue-500 pl-4">

              <h3 className="text-xl font-semibold mb-6">
                {group.title}
              </h3>

              <div className="flex flex-wrap gap-3">
                {group.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 text-sm border border-blue-700 rounded-full text-blue-300 hover:bg-blue-600 hover:text-white transition"
                  >
                    {skill}
                  </span>
                ))}
              </div>

            </div>
          </div>
        ))}
      </div>

    </section>
  );
}