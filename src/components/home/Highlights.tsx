"use client";

import { motion } from "motion/react";
import { Brain, Database, Server, Cloud } from "lucide-react";

const highlights = [
  {
    title: "AI Development",
    description:
      "RAG systems, agent orchestration, LLM integration, and automation workflows",
    icon: Brain
  },
  {
    title: "Machine Learning",
    description:
      "Medical AI, NLP, computer vision, structured validation, and model evaluation",
    icon: Database
  },
  {
    title: "Backend Engineering",
    description:
      "API design, backend services, and database architecture using Python-based frameworks",
    icon: Server
  },
  {
    title: "Deployment",
    description:
      "Docker containerization and cloud deployment experimentation",
    icon: Cloud
  },
];

export default function Highlights() {
  return (
    <section className="py-14 md:py-20">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Technical <span className="text-pink-accent">Focus </span>
          </h2>
          <p className="text-xl text-ink/75 max-w-2xl">
            Applied AI systems with focus on reliability, evaluation, and practical deployment.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-5">
          {highlights.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glass p-7 rounded-3xl"
              >
                <div className="w-14 h-14 flex items-center justify-center rounded-2xl glass-chip text-pink-accent mb-6">
                  <Icon size={28} />
                </div>

                <h3 className="text-xl font-bold mb-3 text-ink">
                  {item.title}
                </h3>

                <p className="text-ink/75 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
