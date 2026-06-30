import { motion } from "framer-motion";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-32 border-t border-border/50">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="max-w-2xl mx-auto text-center"
      >
        <div className="font-mono text-primary mb-4 text-sm tracking-wider uppercase">05. What's Next?</div>
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">Get In Touch</h2>
        
        <p className="text-lg text-muted-foreground mb-12">
          I'm always open to discussing new projects, ambitious ideas, or opportunities in AI and engineering. Whether you have a question or just want to say hi, my inbox is open.
        </p>

        <a 
          href="mailto:varunpatil102030@gmail.com"
          className="inline-flex items-center gap-2 bg-foreground text-background px-8 py-4 font-mono font-medium rounded-sm hover:bg-foreground/90 transition-colors mb-16"
        >
          <Mail className="w-4 h-4" />
          Say Hello
        </a>
        
        <div className="flex justify-center items-center gap-8">
          <a
            href="https://github.com/varun-patil-dev"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 font-mono text-sm"
            data-testid="footer-link-github"
          >
            <Github className="w-5 h-5" />
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/varun-patil-0a116636b/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 font-mono text-sm"
            data-testid="footer-link-linkedin"
          >
            <Linkedin className="w-5 h-5" />
            LinkedIn
          </a>
        </div>
      </motion.div>
      
      <div className="mt-32 text-center text-sm font-mono text-muted-foreground/50">
        Designed & Built by Varun Patil
      </div>
    </section>
  );
}
