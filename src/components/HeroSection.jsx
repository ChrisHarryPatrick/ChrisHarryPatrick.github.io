import { ArrowDown } from "lucide-react";

const highlights = [
  {
    label: "Published short paper",
    title:
      "Federated Learning with Dynamic Data Distribution and Client Participation",
    text: "Reaches 87.53% accuracy on CIFAR-10 with 20 clients, ahead of FedAvg, FedProx and FedDyn.",
    link: "Read the full paper",
    url: "/federated-learning-paper.pdf",
  },
  {
    label: "Featured project",
    title: "HotelOS",
    text: "Hotel operations platform with AI-assisted planning: it forecasts housekeeping work and helps assign rooms to staff.",
    link: "View code",
    url: "https://github.com/ChrisHarryPatrick/HotelOs",
  },
];

export const HeroSection = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-4 py-24"
    >
      <div className="container max-w-4xl mx-auto text-center z-10">
        <div className="space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            <span className="opacity-0 animate-fade-in"> Hi, I'm</span>
            <span className="text-primary opacity-0 animate-fade-in-delay-1">
              {" "}
              Chris Harry
            </span>
            <span className="text-gradient opacity-0 animate-fade-in-delay-2">
              {" "}
              Patrick
            </span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto opacity-0 animate-fade-in-delay-3">
            I build AI and machine learning applications. My work includes
            federated learning research, AI-assisted planning for hotels and a
            PDF chat app that runs on a local language model.
          </p>

          <div className="pt-4 opacity-0 animate-fade-in-delay-4">
            <a href="#projects" className="cosmic-button">
              View My Work
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6 text-left opacity-0 animate-fade-in-delay-4">
            {highlights.map((item) => (
              <a
                key={item.title}
                href={item.url}
                target="_blank"
                rel="noreferrer"
                className="gradient-border p-5 card-hover shadow-xs flex flex-col"
              >
                <span className="text-xs font-semibold uppercase tracking-wide text-primary">
                  {item.label}
                </span>
                <span className="font-semibold mt-2">{item.title}</span>
                {item.text && (
                  <span className="text-sm text-muted-foreground mt-1">
                    {item.text}
                  </span>
                )}
                <span className="text-sm text-primary mt-auto pt-3">
                  {item.link} &rarr;
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 hidden md:flex flex-col items-center animate-bounce">
        <span className="text-sm text-muted-foreground mb-2"> Scroll </span>
        <ArrowDown className="h-5 w-5 text-primary" />
      </div>
    </section>
  );
};
