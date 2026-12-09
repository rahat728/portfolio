export default function ProjectCard({ project }) {
  return (
    <li>
      <a href={project.href}>
        <div className="img-wrapper">
          <img src={project.image} alt={project.alt} />
        </div>
        <span className="h5 tag">{project.tags}</span>
        <h3>{project.title}</h3>
      </a>
    </li>
  );
}
