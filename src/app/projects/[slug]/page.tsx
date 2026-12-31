"use client";

import { useParams, Link, useNavigate } from "react-router-dom";
import { projects } from "../../../data/projects";
import { ArrowLeft, Github, ExternalLink } from "lucide-react";
import { motion } from "motion/react";

export default function ProjectDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="pt-40 text-center space-y-8">
        <h1 className="text-3xl font-bold">Project not available</h1>
        <button 
          onClick={() => navigate('/projects')}
          className="bg-[#B5175A] text-white px-6 py-2 rounded-xl"
        >
          All Projects
        </button>
      </div>
    );
  }

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="py-8 md:py-14"
    >
      <div className="glass rounded-3xl p-5 md:p-10 max-w-4xl mx-auto">

        {/* Back */}
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-sm mb-10 hover:text-[#B5175A]"
        >
          <ArrowLeft size={16} />
          All Projects
        </Link>

        {/* Image */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden mb-10 shadow-sm"
        >
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        <h1 className="text-3xl md:text-4xl font-bold mb-4">
          {project.title}
        </h1>

        <span className="inline-block mb-6 text-xs px-4 py-1 rounded-full glass-chip text-[#B5175A]">
          {project.category}
        </span>

        <p className="text-lg text-ink/80 mb-10 leading-relaxed">
          {project.description}
        </p>

        {project.role && (
          <p className="text-sm text-ink/70 mb-8">
            <span className="font-semibold text-ink">Role:</span> {project.role}
          </p>
        )}

        {project.highlights && (
          <ul className="list-disc pl-5 space-y-3 text-ink/80 leading-relaxed mb-12 marker:text-pink-accent">
            {project.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}

        {/* Buttons */}
        <div className="flex flex-wrap gap-4 mb-14">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              className="inline-flex items-center gap-2 bg-[#B5175A] text-white px-6 py-3 rounded-2xl hover:opacity-90 transition"
            >
              <Github size={18} />
              Source Code
            </a>
          )}

          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              className="inline-flex items-center gap-2 border border-[#B5175A] text-[#B5175A] px-6 py-3 rounded-2xl hover:bg-[#B5175A] hover:text-white transition"
            >
              <ExternalLink size={18} />
              View Demo
            </a>
          )}
        </div>

        {/* Tech */}
        <div className="mt-16">
          <h3 className="text-xl font-semibold mb-4">Tech Stack</h3>
          <div className="flex flex-wrap gap-3">
            {project.tech.map((tech, index) => (
              <span
                key={index}
                className="text-sm px-4 py-2 rounded-full glass-chip text-[#B5175A]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

      </div>
    </motion.section>
  );
}

function Section({ title, content }: { title: string; content: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
    >
      <h2 className="text-2xl font-semibold mb-4">{title}</h2>
      <p className="text-ink/80 leading-relaxed">{content}</p>
    </motion.div>
  );
}
