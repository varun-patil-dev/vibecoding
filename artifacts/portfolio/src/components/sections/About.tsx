import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-24 border-t border-border/50 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="relative z-10"
      >
        <div className="flex items-center gap-4 mb-8">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">01. About</h2>
          <div className="h-px flex-1 bg-border" />
        </div>

        <div className="max-w-2xl space-y-6 text-lg text-muted-foreground leading-relaxed">
          <p>
            I'm a 2nd year student in the BITS Pilani BSCS program. I don't just study computer science; I build systems that apply it.
          </p>
          <p>
            My focus is on <span className="text-foreground font-medium">Artificial Intelligence</span> and <span className="text-foreground font-medium">Multi-Agent Systems</span>. I'm fascinated by the intersection of autonomous agents, complex workflows, and real-world utility.
          </p>
          <p>
            Ambitious, self-driven, and obsessed with shipping products that matter. I build real systems, not just tutorials.
          </p>
        </div>
      </motion.div>
    </section>
  );
}
