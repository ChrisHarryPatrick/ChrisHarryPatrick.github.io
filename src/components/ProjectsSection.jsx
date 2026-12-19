import { ArrowRight, Github } from "lucide-react";

const projects = [
  {
    title: "HotelOS",
    description:
      "AI-assisted hotel operations. It forecasts upcoming housekeeping work, testing several methods against past days to pick the most accurate, and helps assign rooms so workloads stay balanced. Staff use it from their phones.",
    tags: ["AI-assisted planning", "Forecasting", "Next.js", "NestJS", "PostgreSQL"],
    githubUrl: "https://github.com/ChrisHarryPatrick/HotelOs",
  },
  {
    title: "Federated Learning for Image Classification",
    description:
      "Federated training where client data drifts and devices drop in and out. It reached 87.53% accuracy on CIFAR-10, compared with 82.60% for FedAvg.",
    tags: ["Python", "PyTorch", "Flower"],
    githubUrl: "https://github.com/ChrisHarryPatrick/Federated_Learning",
    paperUrl: "/federated-learning-paper.pdf",
  },
  {
    title: "AI PDF Chat Reader",
    description:
      "Ask questions about your PDFs and get answers with page citations. It runs on your own laptop with a local model, so files never leave it.",
    tags: ["Next.js", "Express", "LangChain", "Ollama"],
    githubUrl: "https://github.com/ChrisHarryPatrick/AI-PDF-Chat-Reader",
  },
  {
    title: "Voice Scheduling Agent",
    description:
      "Talk to it to set up a meeting. It collects the details, confirms them and adds the event to Google Calendar.",
    tags: ["Node.js", "LLM", "Google Calendar API"],
    githubUrl: "https://github.com/ChrisHarryPatrick/Voice-Scheduling-Agent",
  },
  {
    title: "Spam Message Detection",
    description:
      "Compared Naive Bayes, SVM and Random Forest classifiers on text messages and reached 96% accuracy.",
    tags: ["Python", "NLP", "Machine Learning"],
  },
  {
    title: "JavaFX Chat Application",
    description:
      "Real-time chat app with private messaging, timestamps and an online user list.",
    tags: ["Java", "JavaFX", "Sockets"],
    githubUrl: "https://github.com/ChrisHarryPatrick/JavaFX-Chat-App",
  },
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          {" "}
          Featured <span className="text-primary"> Projects </span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Mostly AI and machine learning work, with the full-stack engineering
          needed to put it in people's hands.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.title}
              className="bg-card rounded-lg shadow-xs card-hover p-6 flex flex-col"
            >
              <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
              <p className="text-muted-foreground text-sm mb-4">
                {project.description}
              </p>

              <div className="flex flex-wrap justify-center gap-2 mt-auto">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-1 text-xs font-medium border rounded-full bg-secondary text-secondary-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-center gap-4">
                {project.paperUrl && (
                  <a
                    href={project.paperUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm font-medium text-primary hover:underline"
                  >
                    Read paper
                  </a>
                )}
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm font-medium text-primary hover:underline"
                  >
                    Watch demo
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${project.title} on GitHub`}
                    className="text-foreground/80 hover:text-primary transition-colors duration-300"
                  >
                    <Github size={20} />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            className="cosmic-button w-fit flex items-center mx-auto gap-2"
            target="_blank"
            href="https://github.com/ChrisHarryPatrick"
          >
            Check My Github <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};
