export default function Home() {
  return (
    <section id="home" className="hero section-wrap">
      <div className="hero-copy">
        <p className="eyebrow">HELLO, WELCOME TO MY PORTFOLIO</p>
        <h1>Hi, I'm <span>Your Name</span></h1>
        <h2>Full-Stack Developer</h2>
        <p className="intro">
          I build responsive websites and useful web applications.
          I enjoy learning new technologies and solving problems through code.
        </p>
        <div className="actions">
          <a className="button" href="#projects">View Projects</a>
          <a className="button button-outline" href="/resume.pdf" download>Download Resume</a>
        </div>
        <div className="social-links">
          <a href="https://github.com/" target="_blank" rel="noreferrer">GitHub ↗</a>
          <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
        </div>
      </div>
      <div className="hero-art" aria-label="Developer initials illustration">
        <div className="orbit orbit-one"></div>
        <div className="orbit orbit-two"></div>
        <div className="initials">DEV<span>.</span></div>
        <p>BUILD · LEARN · CREATE</p>
      </div>
    </section>
  );
}
