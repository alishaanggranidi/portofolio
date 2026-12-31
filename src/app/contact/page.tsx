import { motion } from 'motion/react';
import { Mail, Linkedin, Github, Send } from 'lucide-react';

export default function Contact() {
  return (
    <div className="pt-32 pb-24 space-y-16">
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <h1 className="text-5xl font-bold">Get In Touch</h1>
        <p className="text-ink/75">
          Have a project in mind or just want to say hi? I'd love to hear from you.
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16">
        {/* Info */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-12 min-w-0"
        >
          <div className="space-y-8">
            <h2 className="text-3xl font-bold">Contact Information</h2>
            <p className="text-ink/80 leading-relaxed">
              Happy to talk about AI engineering, machine learning, or research collaboration. Feel free to reach out through any of these channels.
            </p>
          </div>

          <div className="space-y-6">
            <a 
              href="mailto:anggranidi@gmail.com"
              className="flex items-center gap-6 p-6 glass-card rounded-2xl hover-lift group"
            >
              <div className="w-12 h-12 shrink-0 rounded-full bg-pink-soft/30 flex items-center justify-center text-pink-accent group-hover:bg-pink-accent group-hover:text-white transition-all">
                <Mail size={24} />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-ink/65">Email</p>
                <p className="text-base sm:text-lg font-medium break-all">anggranidi@gmail.com</p>
              </div>
            </a>

            <a 
              href="https://linkedin.com/in/alishaanggranidi"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-6 p-6 glass-card rounded-2xl hover-lift group"
            >
              <div className="w-12 h-12 shrink-0 rounded-full bg-pink-soft/30 flex items-center justify-center text-pink-accent group-hover:bg-pink-accent group-hover:text-white transition-all">
                <Linkedin size={24} />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-ink/65">LinkedIn</p>
                <p className="text-base sm:text-lg font-medium break-all">linkedin.com/in/alishaanggranidi</p>
              </div>
            </a>

            <a 
              href="https://github.com/alishaanggranidi"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-6 p-6 glass-card rounded-2xl hover-lift group"
            >
              <div className="w-12 h-12 shrink-0 rounded-full bg-pink-soft/30 flex items-center justify-center text-pink-accent group-hover:bg-pink-accent group-hover:text-white transition-all">
                <Github size={24} />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-ink/65">GitHub</p>
                <p className="text-base sm:text-lg font-medium break-all">github.com/alishaanggranidi</p>
              </div>
            </a>
          </div>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="self-start glass-card p-6 sm:p-10 rounded-2xl space-y-8 shadow-xl border-pink-soft/20"
        >
          <h2 className="text-2xl font-bold">Send a Message</h2>
          <p className="text-ink/80 leading-relaxed">
            Email is the fastest way to reach me. Tell me a little about the
            project or topic, and I'll get back to you.
          </p>
          <a
            href="mailto:anggranidi@gmail.com?subject=Hello%20Alisha"
            className="flex items-center justify-center gap-2 w-full py-4 rounded-2xl bg-pink-accent text-white font-medium hover:opacity-90 transition"
          >
            <Send size={18} />
            Send an Email
          </a>
        </motion.div>
      </div>
    </div>
  );
}
