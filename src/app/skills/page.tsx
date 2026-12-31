import { motion } from "motion/react";
import { Code2, Server, Globe, Cpu, Cloud, Award } from "lucide-react";

export default function SkillsPage() {
  const skillGroups = [
    {
      title: "Programming Languages",
      icon: <Code2 className="text-pink-accent" />,
      items: ["Python", "SQL", "PHP", "Golang", "C++", "JavaScript", "TypeScript"],
      color: "bg-pink-soft/10"
    },
    {
      title: "Backend & Frameworks",
      icon: <Server className="text-pink-accent" />,
      items: ["Laravel", "FastAPI", "Express", "Node.js", "PostgreSQL", "Redis"],
      color: "bg-pink-soft/10"
    },
    {
      title: "AI & Machine Learning",
      icon: <Cpu className="text-pink-accent" />,
      items: [
        "RAG Architecture",
        "LLM Integration",
        "PyTorch",
        "TensorFlow",
        "LangChain",
        "Model Context Protocol (MCP)",
        "Hugging Face Transformers",
        "Scikit-learn",
        "XGBoost / LightGBM",
        "Explainable AI (SHAP)"
      ],
      color: "bg-pink-accent/10"
    },
    {
      title: "Infrastructure & Deployment",
      icon: <Cloud className="text-pink-accent" />,
      items: ["GCP", "Docker", "Jenkins", "GitHub Actions", "Kubernetes"],
      color: "bg-pink-soft/10"
    }
  ];

  return (
    <section className="py-14 md:py-20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-pink-accent">Skills</span>
          </h1>
          <p className="text-xl text-ink/75 max-w-2xl">
           Tools and technologies used across AI, machine learning, and data projects.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillGroups.map((group, idx) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className={`p-10 rounded-2xl border border-pink-soft/20 ${group.color} transition-all hover:shadow-xl hover:shadow-pink-accent/5 group`}
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="p-4 bg-white rounded-2xl shadow-sm group-hover:scale-110 transition-transform">
                  {group.icon}
                </div>
                <h3 className="text-2xl font-bold text-ink">
                  {group.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-3">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="px-5 py-2.5 text-sm font-medium rounded-xl bg-white text-ink/80 border border-pink-soft/10 shadow-sm hover:border-pink-accent/30 hover:text-pink-accent transition-all cursor-default"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Achievements Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="mt-32 pt-20 border-t border-pink-soft/20"
        >
          <div className="flex items-center gap-4 mb-12">
            <Award className="text-pink-accent" size={32} />
            <h2 className="text-4xl font-bold">Achievements</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "ICEB 2026 Conference Paper",
                desc: "Co-author and presenter of \"Prioritising Service Attributes in Price-Regulated Retail Pharmacies: Evidence from Indonesia\".",
                image: "/images/projects/pharmacy.svg"
              },
              {
                title: "Conference & Academic Achievements",
                desc: "Presenter ICGTD Conference",
                image: "/images/achievements/icgtd.png"
              },
              {
                title: "Dicoding Camp Powered by DBS Foundation",
                desc: "Machine Learning Path (2025), Top 5 Most Interactive Student at English ILT Weekly Session.",
                image: "/images/achievements/dicoding.png"
              }
            ].map((achievement, idx) => (
              <div key={idx} className="p-8 bg-white rounded-2xl border border-pink-soft/10 shadow-sm hover:shadow-md transition-shadow">
                <img src={achievement.image} alt={achievement.title} loading="lazy" className="rounded-xl mb-4 w-full aspect-[4/3] object-contain" />
                <p className="text-pink-accent font-mono text-xs uppercase tracking-widest mb-4"></p>
                <h4 className="text-xl font-bold mb-3">{achievement.title}</h4>
                <p className="text-ink/75">{achievement.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
