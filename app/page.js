import Header from "./components/Header";
import ProjectsGrid from "./components/ProjectsGrid";
import About from "./components/About";
import Footer from "./components/Footer";
import { projects } from "./data/projects";

export default function Home() {
  return (
    <>
      <Header />
      <main className="content">
        <section className="projects" aria-labelledby="projects-heading">
          <div className="container">
            <h1 id="projects-heading" className="section-title">
              My Projects
              <br />
              <br />
            </h1>
            <ProjectsGrid projects={projects} />
          </div>
        </section>
        <About />
      </main>
      <Footer />
    </>
  );
}
