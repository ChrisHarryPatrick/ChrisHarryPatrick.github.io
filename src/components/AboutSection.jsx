import { Brain, Code, Database } from "lucide-react";

export const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-4 relative">
      {" "}
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          About <span className="text-primary"> Me</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">
              AI and Machine Learning Developer
            </h3>

            <p className="text-muted-foreground">
              I finished my M.S. in Computer Science at the University of
              Wisconsin-Milwaukee in 2025, where my coursework included
              Machine Learning and Natural Language Processing. My research was
              on federated learning for image classification.
            </p>

            <p className="text-muted-foreground">
              I like putting AI to work on everyday problems: planning a
              hotel's housekeeping, answering questions about PDFs with a local
              model, or booking meetings by voice. I build the full stack around
              it too, so people can actually use it.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
              <a href="#contact" className="cosmic-button">
                {" "}
                Get In Touch
              </a>

              <a
                href="/ChrisHarryPatrick_RESUME.pdf"
                download="ChrisHarryPatrick_RESUME.pdf"
                className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300"
              >
                Download CV
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6">
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Brain className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">
                    AI & Machine Learning
                  </h4>
                  <p className="text-muted-foreground">
                    Federated learning in PyTorch, NLP classifiers, document Q&A
                    with local models and voice assistants.
                  </p>
                </div>
              </div>
            </div>
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Code className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">
                    {" "}
                    Full-Stack Development
                  </h4>
                  <p className="text-muted-foreground">
                    Web apps with React, Next.js, NestJS and Express, plus desktop
                    apps in JavaFX.
                  </p>
                </div>
              </div>
            </div>
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Database className="h-6 w-6 text-primary" />
                </div>

                <div className="text-left">
                  <h4 className="font-semibold text-lg">
                    Data & System Design
                  </h4>
                  <p className="text-muted-foreground">
                    PostgreSQL with Prisma, role-based access, real-time updates and
                    apps that keep working when the wifi drops.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
