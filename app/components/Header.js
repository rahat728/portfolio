import Link from "next/link";

export default function Header() {
  return (
    <header className="header">
      <div className="container">
        <h1 className="logo">
          <Link href="/" title="Asifuzzaman Rahat">Asifuzzaman Rahat</Link>
        </h1>
        <nav className="nav" aria-label="Primary">
          <a
            href="https://drive.google.com/file/d/1_zre73-kLSgCWqw72gzHE61uTTQN8OuW/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            title="Resume"
          >
            Resume
          </a>
          <a
            href="https://www.linkedin.com/in/katie-rees-hughes/"
            target="_blank"
            rel="noopener noreferrer"
            title="LinkedIn"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/katie-hughes"
            target="_blank"
            rel="noopener noreferrer"
            title="Github"
          >
            Github
          </a>
        </nav>
      </div>
    </header>
  );
}
