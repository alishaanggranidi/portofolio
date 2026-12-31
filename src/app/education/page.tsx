import { motion } from "motion/react";
import { GraduationCap, Calendar, MapPin } from "lucide-react";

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
        "Co-author and presenter of an ICEB 2026 conference paper on service quality in pharmacy retail"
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
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-pink-accent">Education</span>
          </h1>
          <p className="text-xl text-ink/75 max-w-2xl">
          </p>
        </motion.div>

        <div className="space-y-12">
          {education.map((edu, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="group relative pl-12 before:absolute before:left-0 before:top-0 before:bottom-0 before:w-px before:bg-pink-soft/30"
            >
              {/* Icon */}
              <div className="absolute left-0 top-0 -translate-x-1/2 w-12 h-12 rounded-2xl bg-white border border-pink-soft/20 shadow-sm flex items-center justify-center text-pink-accent group-hover:scale-110 transition-transform">
                <GraduationCap size={24} />
              </div>

              <div className="bg-white p-10 rounded-2xl border border-pink-soft/10 shadow-sm hover:shadow-xl hover:shadow-pink-accent/5 transition-all">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                  <div>
                    <h3 className="text-3xl font-bold text-ink mb-1">{edu.school}</h3>
                    <div className="flex items-center gap-4 text-ink/65 text-sm">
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
                  <div className="px-6 py-2 rounded-full bg-pink-accent text-white text-sm font-bold shadow-lg shadow-pink-accent/20">
                    {edu.degree}
                  </div>
                </div>

                {edu.major && (
                  <p className="text-xl text-ink/80 font-medium mb-8">
                    Concentration in <span className="text-pink-accent">{edu.major}</span>
                  </p>
                )}

                <div className="space-y-3">
                  <p className="text-xs uppercase tracking-[0.2em] text-ink/65 font-bold mb-4"></p>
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
