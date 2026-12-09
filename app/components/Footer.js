export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <section className="contact">
          <h2>Contact</h2>
          <a href="mailto:you@example.com" title="you@example.com">
            you@example.com
          </a>
        </section>
        <section className="follow">
          <h2>Follow</h2>
          <ul className="no-bullet">
            <li>
              <a
                href="https://drive.google.com/file/d/1_zre73-kLSgCWqw72gzHE61uTTQN8OuW/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                title="Resume"
              >
                Resume
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/in/katie-rees-hughes/"
                target="_blank"
                rel="noopener noreferrer"
                title="LinkedIn"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href="https://github.com/katie-hughes"
                target="_blank"
                rel="noopener noreferrer"
                title="Github"
              >
                Github
              </a>
            </li>
          </ul>
        </section>
      </div>
    </footer>
  );
}
