import { motion } from "motion/react";
import { Calendar, MapPin } from "lucide-react";

export default function EducationPage() {
  const education = [
    {
      school: "Institut Teknologi Sepuluh Nopember (ITS)",
      degree: "Master's in Informatics",
      major: "",
      period: "Aug 2026 – Present",
      location: "Surabaya, Indonesia",
      achievements: [
        "Research projects in explainable AI, NLP, and educational data mining",
        "Paper presenter and co-author at the 10th International Conference on Economics and Business (ICEB), November 2026"
      ]
    },
    {
      school: "Telkom University",
      degree: "Bachelor of Informatics",
      major: "Intelligent Systems & Data Science",
      period: "Sep 2022 – Jan 2026",
      location: "Bandung, Indonesia",
      achievements: [
        "Graduated Cum Laude, GPA 3.80/4.00",
        "Coursework in machine learning, data structures, algorithms, and database systems",
        "Academic involvement in AI and data related projects, with a thesis on breast cancer detection from mammograms",
        "Teaching assistant for Mathematical Logic and Discrete Mathematics"
      ]
    },
    {
      school: "SMA Negeri 1 Mataram",
      degree: "Natural Sciences and Mathematics",
      major: "Mathematics, Chemistry, Biology",
      period: "2019 - 2022",
      location: "Mataram, Indonesia",
      achievements: []
    }
  ];

  return (
    <section className="py-14 md:py-20">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Education</h1>
        </motion.div>

        <div className="space-y-5">
          {education.map((edu, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="glass p-6 md:p-9 rounded-3xl">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                  <div>
                    <h3 className="text-2xl md:text-3xl font-bold text-ink mb-2">{edu.school}</h3>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-ink/70 text-sm">
                      <span className="flex items-center gap-1.5">
                        <Calendar size={14} />
                        {edu.period}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <MapPin size={14} />
                        {edu.location}
                      </span>
                    </div>
                  </div>
                  <div className="px-5 py-2 rounded-full bg-pink-accent text-white text-sm font-semibold">
                    {edu.degree}
                  </div>
                </div>

                {edu.major && (
                  <p className="text-xl text-ink/80 font-medium mb-8">
                    Concentration in <span className="text-pink-accent">{edu.major}</span>
                  </p>
                )}

                <div className="space-y-3">
                  {edu.achievements.map((ach, i) => (
                    <div key={i} className="flex items-start gap-3 text-ink/75">
                      <div className="w-1.5 h-1.5 rounded-full bg-pink-accent mt-2 shrink-0" />
                      {ach}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
