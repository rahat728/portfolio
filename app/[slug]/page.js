import { notFound } from "next/navigation";
import Script from "next/script";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ProjectNav from "../components/ProjectNav";
import { projectPages, getProjectBySlug } from "../data/projectPages";
import { prefixContentPaths } from "../data/basePath";

export function generateStaticParams() {
  return projectPages.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }) {
  const project = getProjectBySlug(params.slug);
  if (!project) return {};
  return {
    title: `Asifuzzaman Rahat / ${project.title}`,
    description: `${project.title} - ${project.tech}`,
  };
}

export default function ProjectPage({ params }) {
  const project = getProjectBySlug(params.slug);
  if (!project) notFound();

  const needsMathJax = /\\\(|\\\[|\$\$|\\begin\{/.test(project.content);
  const content = prefixContentPaths(project.content);

  return (
    <>
      <Header />
      <main className="content">
        <section className="project">
          <div className="container">
            <span className="h2">Project Title &amp; GitHub Link</span>
            <h1>
              <a href={project.github} target="_blank" rel="nofollow noopener noreferrer" title={project.title}>
                {project.title}
              </a>
            </h1>
            <div className="project-meta">
              <span className="h2">Technologies</span>
              <p className="semibold">{project.tech}</p>
            </div>
            <span className="h2">Project</span>
            <div
              className="project-body"
              dangerouslySetInnerHTML={{ __html: content }}
            />
          </div>
        </section>
        <ProjectNav prev={project.prev} next={project.next} />
      </main>
      <Footer />
      {needsMathJax && (
        <Script
          id="mathjax"
          src="https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-mml-chtml.js"
          strategy="afterInteractive"
        />
      )}
    </>
  );
}
