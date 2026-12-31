"use client";

import { motion } from "motion/react";
import { Brain, Database, Server, Cloud } from "lucide-react";

const highlights = [
  {
    title: "AI Development",
    description:
      "RAG systems, agent orchestration, LLM integration, and automation workflows",
    icon: Brain,
    color: "bg-pink-soft/10"
  },
  {
    title: "Machine Learning",
    description:
      "Medical AI, NLP, computer vision, structured validation, and model evaluation",
    icon: Database,
    color: "bg-pink-accent/10"
  },
  {
    title: "Backend Engineering",
    description:
      "API design, backend services, and database architecture using Python-based frameworks",
    icon: Server,
    color: "bg-pink-soft/10"
  },
  {
    title: "Deployment",
    description:
      "Docker containerization and cloud deployment experimentation",
    icon: Cloud,
    color: "bg-pink-soft/10"
  },
];

export default function Highlights() {
  return (
    <section className="py-14 md:py-20">
      <div className="max-w-7xl mx-auto">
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
        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8">
          {highlights.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`group p-10 rounded-2xl border border-pink-soft/10 ${item.color} transition-all hover:shadow-2xl hover:shadow-pink-accent/5`}
              >
                <div className="w-16 h-16 flex items-center justify-center rounded-2xl bg-white shadow-sm text-pink-accent mb-8 group-hover:scale-110 transition-transform">
                  <Icon size={28} />
                </div>

                <h3 className="text-2xl font-bold mb-4 text-ink">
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
