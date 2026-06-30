import { motion } from "framer-motion";

export default function Education() {
  return (
    <section id="education" className="py-24 border-t border-border/50">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center gap-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">04. Education</h2>
          <div className="h-px flex-1 bg-border" />
        </div>

        <div className="relative border-l border-border ml-4 md:ml-0 pl-8 md:pl-12 py-4">
          <div className="absolute w-4 h-4 bg-background border-2 border-primary rounded-full -left-[9px] top-6" />
          
          <div className="font-mono text-primary text-sm mb-2">2025 - Present</div>
          <h3 className="text-2xl font-bold text-foreground mb-1">BITS Pilani</h3>
          <div className="text-xl text-muted-foreground mb-4">Bachelor of Science in Computer Science</div>
          
          <p className="text-muted-foreground/80 max-w-2xl leading-relaxed">
            Second-year student in the online degree program. Building a strong theoretical foundation while actively applying it to real-world engineering problems and AI systems.
          </p>
        </div>
      </motion.div>
    </section>
  );
}
