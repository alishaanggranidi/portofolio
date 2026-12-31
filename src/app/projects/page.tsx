"use client";

import { useState } from "react";
import { Link } from "react-router-dom";
import { projects } from "../../data/projects";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, Filter } from "lucide-react";

const filters = ["All", "AI Systems", "Machine Learning", "Research", "Data Engineering", "Web Development", "Automation"];

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section className="py-14 md:py-20">
      <div className="max-w-6xl mx-auto">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Projects</h1>
          <p className="text-xl text-ink/75 max-w-2xl">
            Practical implementations across AI and data systems.
          </p>
        </motion.div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-2.5 mb-10">
          <div className="flex items-center gap-2 text-ink/65 mr-4">
            <Filter size={16} />
            <span className="text-xs font-semibold">Filter By</span>
          </div>
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-5 py-2.5 rounded-2xl text-sm font-medium transition-all duration-300 ${
                activeFilter === filter
                  ? "bg-ink text-white"
                  : "glass-chip text-ink/80 hover:text-pink-accent"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-5 md:gap-7">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.slug}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="group glass rounded-3xl p-4 md:p-5 flex flex-col"
              >
                <Link to={`/projects/${project.slug}`} className="block relative aspect-[16/10] rounded-2xl overflow-hidden mb-5">
                  <img 
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                    src={project.image}
                  />
                </Link>

                <div className="flex-1 px-1 pb-1">
                  <p className="mb-1 text-sm font-medium text-pink-accent">{project.category}</p>
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <h3 className="text-2xl font-bold text-ink group-hover:text-pink-accent transition-colors">
                      {project.title}
                    </h3>
                    <Link to={`/projects/${project.slug}`} className="w-12 h-12 shrink-0 rounded-full glass-chip flex items-center justify-center text-ink group-hover:bg-pink-accent group-hover:text-white group-hover:border-pink-accent transition-all">
                      <ArrowRight size={20} />
                    </Link>
                  </div>

                  <p className="text-ink/75 leading-relaxed mb-5 line-clamp-2">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-semibold glass-chip px-3 py-1.5 rounded-full text-pink-accent"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
