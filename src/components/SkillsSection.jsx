export const SkillsSection = () => {
  const skillGroups = [
    {
      title: "AI & Machine Learning 🤖",
      items: [
        "PyTorch",
        "Federated Learning",
        "Flower",
        "NLP",
        "LangChain",
        "Ollama",
        "RAG",
        "LLM Applications",
        "Forecasting",
      ],
    },
    {
      title: "Languages 🧠",
      items: ["Java", "Python", "TypeScript", "JavaScript", "SQL", "C", "C++", "HTML", "CSS"],
    },
    {
      title: "Frameworks & Libraries 🧩",
      items: [
        "React",
        "Next.js",
        "NestJS",
        "Node.js",
        "Express",
        "Tailwind CSS",
        "Socket.IO",
        "JavaFX",
      ],
    },
    {
      title: "Database Systems 🗄️",
      items: ["PostgreSQL", "MySQL", "Prisma", "HNSWLib (vector store)"],
    },
    {
      title: "Version Control & Tools 🤝",
      items: ["Git", "GitHub", "Docker", "Jest"],
    },
  ];

  return (
    <section id="skills" className="py-24 px-4 bg-secondary/30 relative z-10">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-4xl font-bold text-center mb-16">
          My <span className="text-primary">Skills</span>
        </h2>

        <div className="space-y-12 ">
          {skillGroups.map((group, i) => (
            <div
              key={i}
              className="relative z-10 gradient-border p-6 sm:p-8 shadow-xs"
            >
              <h3 className="text-2xl font-semibold mb-6 text-foreground justify-center flex items-center gap-2">
                {group.title}
              </h3>

              <div className="flex justify-center flex-wrap gap-3">
                {group.items.map((skill, j) => (
                  <span
                    key={j}
                    className="px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold tracking-wide shadow-sm backdrop-blur-sm hover:scale-105 transition-all"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
