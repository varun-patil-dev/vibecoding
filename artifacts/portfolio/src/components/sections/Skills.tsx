import { motion } from "framer-motion";

const skillGroups = [
  {
    label: "Languages",
    skills: ["Java", "Python"],
  },
  {
    label: "Frameworks",
    skills: ["Spring", "Spring Boot", "FastAPI"],
  },
  {
    label: "Infrastructure",
    skills: ["Docker", "Git", "GitHub"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 border-t border-border/50">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center gap-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">03. Stack</h2>
          <div className="h-px flex-1 bg-border" />
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {skillGroups.map((group, gi) => (
            <motion.div
              key={gi}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: gi * 0.1 }}
              className="border border-border bg-card/40 p-6 rounded-sm relative"
            >
              <div className="absolute top-0 left-0 w-10 h-px bg-primary" />
              <div className="font-mono text-primary text-xs uppercase tracking-widest mb-5">
                {group.label}
              </div>
              <div className="flex flex-col gap-3">
                {group.skills.map((skill, si) => (
                  <motion.div
                    key={si}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: gi * 0.1 + si * 0.05 }}
                    className="flex items-center gap-3 text-sm font-mono text-foreground"
                  >
                    <span className="w-1 h-1 rounded-full bg-primary flex-shrink-0" />
                    {skill}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
