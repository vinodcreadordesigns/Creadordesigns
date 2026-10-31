import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { PROJECTS } from "../data/workData";

/*
  Ye abhi ek simple common page hai (placeholder).
  Baad me har project ki alag file banani ho to:
  pages/projects/DrSuggest.jsx, pages/projects/TheCocoLove.jsx ... banao
  aur App.jsx me alag route do (neeche reply me example hai).
*/
export default function ProjectDetailPage() {
  const { slug } = useParams();
  const project = PROJECTS.find((p) => p.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!project) {
    return (
      <div className="min-h-screen bg-cream px-6 pt-40 md:px-12">
        <h1 className="font-display text-3xl font-bold text-ink">Project not found</h1>
        <Link to="/projects" className="mt-6 inline-block font-semibold text-ink underline">
          &larr; Back to projects
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream px-4 pb-24 pt-32 sm:px-6 md:px-12 md:pt-48">
      <div className="mx-auto max-w-5xl">
        <Link to="/projects" className="text-sm font-semibold text-ink hover:underline">
          &larr; All projects
        </Link>

        <h1 className="mt-6 font-display text-4xl font-extrabold text-ink md:text-6xl">
          {project.title}
        </h1>
        <span className="mt-3 inline-block rounded-full bg-lime-100 px-3 py-1 text-xs font-medium text-lime-800">
          {project.category}
        </span>

        <img
          src={project.image}
          alt={project.alt || project.title}
          className="mt-10 w-full rounded-3xl object-cover"
        />

        <div className="mt-10 grid grid-cols-3 gap-3 sm:gap-5">
          {[
            ["Conversion", project.metrics.conversion],
            ["Avg order value", project.metrics.aov],
            ["Bounce rate", project.metrics.bounce],
          ].map(([label, value]) => (
            <div key={label} className="rounded-2xl bg-lime-100/70 p-4 sm:p-6">
              <p className="font-display text-xl font-semibold text-lime-700 sm:text-3xl">{value}</p>
              <p className="mt-1 text-xs text-neutral-600 sm:text-sm">{label}</p>
            </div>
          ))}
        </div>

        <h2 className="mt-12 font-display text-xl font-semibold text-ink">About brand</h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-neutral-700">{project.about}</p>
      </div>
    </div>
  );
}