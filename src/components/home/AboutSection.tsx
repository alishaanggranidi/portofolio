"use client";

import { motion } from "motion/react";
import { Linkedin, Github, Mail, Instagram } from "lucide-react";

export default function AboutSection() {
  return (
    <section className="py-32 border-t border-pink-soft/20">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-20 items-center">
            {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-ink">
            About <span className="text-pink-accent">Me.</span>
          </h2>

          <p className="mt-6 text-lg text-ink/75 leading-relaxed">
            I'm an AI Engineer at Megavision and a Master's student in
            Informatics at Institut Teknologi Sepuluh Nopember (ITS). My work
            combines machine learning, retrieval based architectures, and
            backend integration to create solutions that are not only
            intelligent, but reliable.
          </p>

          <p className="mt-6 text-lg text-ink/75 leading-relaxed">
            My research interests are NLP, explainable AI, and medical AI, with an
            emphasis on leakage-free evaluation and results that can be
            reproduced.
          </p>

            {/* Social Media */}   
          <div className="flex gap-5 mt-8">
            <a
              href="https://linkedin.com/in/alishaanggranidi"
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink/65 hover:text-pink-accent transition"
            >
              <Linkedin size={22} />
            </a>

            <a
              href="https://github.com/alishaanggranidi"
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink/65 hover:text-pink-accent transition"
            >
              <Github size={22} />
            </a>
            <a
              href="mailto:anggranidi@gmail.com"
              className="text-ink/65 hover:text-pink-accent transition"
            >
              <Mail size={22} />
            </a>
            <a
              href="https://instagram.com/anggranidi"
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink/65 hover:text-pink-accent transition">        
              <Instagram size={22} />
            </a>
          </div>
        </motion.div>

            {/* Image */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex justify-end"
        >
          <div className="relative w-72 h-72 md:w-80 md:h-80 rounded-2xl overflow-hidden shadow-xl border border-pink-soft/30">
            <img
              src="/images/profile.jpeg"
              alt="Alisha Anggranidi Salsabila"
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
}