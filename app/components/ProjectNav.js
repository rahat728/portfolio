import Link from "next/link";

export default function ProjectNav({ prev, next }) {
  return (
    <section className="project-navigation">
      <div className="container">
        {prev && (
          <Link href={prev.href} className="prev" title={`Previous ${prev.title}`}>
            <span className="h2 nav-label">Previous</span>
            <br />
            <span className="arrow" aria-hidden="true">&larr; </span>
            <h2 style={{ display: "inline-block", verticalAlign: "middle" }}>{prev.title}</h2>
          </Link>
        )}
        {next && (
          <Link href={next.href} className="next" title={`Next ${next.title}`}>
            <span className="h2 nav-label">Next</span>
            <br />
            <h2 style={{ display: "inline-block", verticalAlign: "middle" }}>{next.title}</h2>
            <span className="arrow" aria-hidden="true"> &rarr;</span>
          </Link>
        )}
      </div>
    </section>
  );
}
