import { motion } from "framer-motion";
import { ArrowRight, Github, Linkedin } from "lucide-react";

export default function Hero() {
  return (
    <section id="hero" className="min-h-[85vh] flex flex-col justify-center pt-20 pb-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="max-w-4xl"
      >
        <div className="flex items-center gap-4 mb-6">
          <div className="h-px w-12 bg-primary"></div>
          <span className="font-mono text-primary text-sm font-medium tracking-wider uppercase">
            Varun Patil
          </span>
        </div>
        
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-6 leading-tight">
          Building <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">intelligence</span>. <br />
          Moving fast.
        </h1>
        
        <h2 className="text-xl md:text-2xl text-muted-foreground font-mono mb-10 max-w-2xl leading-relaxed">
          CS Student & Builder | BITS BSCS
        </h2>
        
        <p className="text-lg text-muted-foreground/80 mb-12 max-w-2xl border-l-2 border-border pl-6">
          Architecting real AI systems and multi-agent workflows. 
          I don't just write code; I orchestrate logic in the dark.
        </p>

        <div className="flex flex-wrap items-center gap-6">
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 font-mono font-medium rounded-sm hover:bg-primary/90 transition-colors"
          >
            View Work
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </motion.a>
          
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/varun-patil-dev"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 text-muted-foreground hover:text-primary hover:bg-muted/50 rounded-sm transition-all border border-border"
              data-testid="link-github"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/varun-patil-0a116636b/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 text-muted-foreground hover:text-primary hover:bg-muted/50 rounded-sm transition-all border border-border"
              data-testid="link-linkedin"
            >
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
