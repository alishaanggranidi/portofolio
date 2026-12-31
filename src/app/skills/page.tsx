import { motion } from "motion/react";
import { Code2, Server, Globe, Cpu, Cloud, Award } from "lucide-react";

export default function SkillsPage() {
  const skillGroups = [
    {
      title: "Programming Languages",
      icon: <Code2 className="text-pink-accent" />,
      items: ["Python", "SQL", "PHP", "Golang", "C++", "JavaScript", "TypeScript"]
    },
    {
      title: "Backend & Frameworks",
      icon: <Server className="text-pink-accent" />,
      items: ["Laravel", "FastAPI", "Express", "Node.js", "PostgreSQL", "Redis"]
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
      ]
    },
    {
      title: "Infrastructure & Deployment",
      icon: <Cloud className="text-pink-accent" />,
      items: ["GCP", "Docker", "Jenkins", "GitHub Actions", "Kubernetes"]
    }
  ];

  return (
    <section className="py-14 md:py-20">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Skills</h1>
          <p className="text-xl text-ink/75 max-w-2xl">
           Tools and technologies used across AI, machine learning, and data projects.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-5">
          {skillGroups.map((group, idx) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className={`glass p-6 md:p-9 rounded-3xl`}
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="p-4 glass-chip rounded-2xl">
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
                    className="glass-chip px-4 py-2 text-sm font-medium rounded-xl"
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
          className="mt-20"
        >
          <div className="flex items-center gap-4 mb-12">
            <Award className="text-pink-accent" size={32} />
            <h2 className="text-4xl font-bold">Achievements</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {[
              {
                title: "Paper Presenter, ICEB 2026",
                desc: "10th International Conference on Economics and Business, Universitas Airlangga, 12 November 2026. Co-author of \"Prioritising Service Attributes in a Price-Regulated Retail Pharmacy Market: Attribute-Level Quality and Service Recovery Across Three Digital Channels in Indonesia\".",
                image: "/images/achievements/iceb-2026.jpg"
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
              <div key={idx} className="glass p-5 md:p-6 rounded-3xl">
                <img src={achievement.image} alt={achievement.title} loading="lazy" className="rounded-xl mb-4 w-full aspect-[4/3] object-contain" />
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
