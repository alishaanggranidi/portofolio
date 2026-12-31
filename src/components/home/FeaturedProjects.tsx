import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { projects } from "../../data/projects";

export default function FeaturedProjects() {
  return (
    <section className="max-w-6xl mx-auto pt-20 md:pt-28">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <h2 className="text-3xl md:text-4xl font-bold">Recent work</h2>
        <Link to="/projects" className="inline-flex items-center gap-2 font-semibold text-pink-accent hover:text-ink transition-colors">
          All projects <ArrowRight size={18} />
        </Link>
      </div>
      <div className="grid md:grid-cols-2 gap-5 md:gap-7">
        {projects.slice(0, 4).map((project) => (
          <Link key={project.slug} to={`/projects/${project.slug}`} className="group glass hover-lift rounded-3xl p-4 md:p-5">
            <img src={project.image} alt="" className="w-full aspect-[16/10] object-cover rounded-2xl" />
            <h3 className="mt-5 text-xl font-bold group-hover:text-pink-accent transition-colors">{project.title}</h3>
            {project.role && <p className="mt-1 text-sm font-medium text-pink-accent">{project.role}</p>}
            <p className="mt-2 text-ink/75 leading-relaxed line-clamp-3">{project.description}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
