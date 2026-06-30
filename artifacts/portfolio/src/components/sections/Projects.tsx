import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "Multi-Agent Orchestration using YAML",
    description:
      "A system for orchestrating multiple AI agents using YAML-based configuration. Handles subagent workflows, coordination, and execution pipelines — enabling complex multi-agent tasks to be defined declaratively and run reliably.",
    tech: ["Python", "YAML", "AI Agents", "Workflow Automation"],
    github:
      "https://github.com/auraforge-at-auraverse-2-2026/multi-agent-orchestration-using-yaml",
  },
  {
    title: "omniBoxa",
    description:
      "A versatile backend service built with a focus on modularity and scalability. Provides a unified API layer for handling diverse requests, featuring robust routing, service orchestration, and clean separation of concerns.",
    tech: ["Java", "Spring Boot", "Spring", "Docker", "REST API"],
    github: "https://github.com/varun-patil-dev/omniBoxa",
  },
  {
    title: "Kovidam",
    description:
      "AI Hiring Platform with GitHub-based candidate evaluation and talent intelligence. Uses AI to assess candidates from their real-world code contributions and activity, removing bias from early-stage hiring.",
    tech: ["TypeScript", "React", "FastAPI", "AI/LLM APIs", "Talent Intelligence"],
    link: "https://kovidam.co.in",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 border-t border-border/50">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center gap-4 mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">02. Work</h2>
          <div className="h-px flex-1 bg-border" />
        </div>

        <div className="grid gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative border border-border bg-card/40 hover:border-primary/40 hover:bg-card/60 transition-all duration-300 rounded-sm p-8"
            >
              <div className="absolute top-0 left-0 w-16 h-px bg-gradient-to-r from-primary to-transparent" />
              <div className="absolute top-0 left-0 w-px h-16 bg-gradient-to-b from-primary to-transparent" />

              <div className="font-mono text-primary text-xs mb-3 uppercase tracking-widest">
                Project — {String(index + 1).padStart(2, "0")}
              </div>

              <h3 className="text-xl font-bold mb-4 group-hover:text-primary transition-colors">
                {project.title}
              </h3>

              <p className="text-muted-foreground leading-relaxed mb-6">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-3 mb-6">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="font-mono text-xs text-primary/70 border border-primary/20 bg-primary/5 px-3 py-1 rounded-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-4">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors font-mono"
                  >
                    <Github className="w-4 h-4" />
                    Source
                  </a>
                )}
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors font-mono"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Live
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
