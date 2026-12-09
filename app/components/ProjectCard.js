import { withBasePath } from "../data/basePath";

export default function ProjectCard({ project }) {
  return (
    <li>
      <a href={withBasePath(project.href)}>
        <div className="img-wrapper">
          <img src={withBasePath(project.image)} alt={project.alt} />
        </div>
        <span className="h5 tag">{project.tags}</span>
        <h3>{project.title}</h3>
      </a>
    </li>
  );
}
