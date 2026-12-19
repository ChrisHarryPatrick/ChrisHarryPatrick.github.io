const experience = [
  {
    role: "Teaching Assistant & Grader",
    place: "University of Wisconsin-Milwaukee",
    time: "Aug 2023 - May 2025",
    points: [
      "Ran 25+ Java lab sessions for over 100 students, and average lab scores went up 15%",
      "Mentored 60+ students in Computer Security",
      "Graded 200+ DBMS assignments and cut turnaround time by 20%",
    ],
  },
];

const education = [
  {
    degree: "M.S. in Computer Science",
    school: "University of Wisconsin-Milwaukee (2023 - 2025)",
    courses: "Machine Learning, Natural Language Processing, Cyber Security, Computer Networks",
  },
  {
    degree: "B.E. in Computer Science and Engineering",
    school: "Velammal Engineering College, Chennai (2019 - 2023)",
  },
];

export const ExperienceSection = () => {
  return (
    <section id="experience" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-3xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          My <span className="text-primary">Experience</span>
        </h2>

        <div className="space-y-6 text-left">
          {experience.map((job) => (
            <div key={job.role} className="gradient-border p-6">
              <h3 className="text-xl font-semibold">{job.role}</h3>
              <p className="text-sm text-primary mb-3">
                {job.place} | {job.time}
              </p>
              <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          ))}

          {education.map((item) => (
            <div key={item.degree} className="gradient-border p-6">
              <h3 className="text-xl font-semibold">{item.degree}</h3>
              <p className="text-muted-foreground">{item.school}</p>
              {item.courses && (
                <p className="text-sm text-muted-foreground mt-1">
                  {item.courses}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
