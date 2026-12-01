"use client";

export function Footer() {
  return (
    <footer className="cinematic-footer">
      <div className="section-inner footer-inner">
        <div className="footer-brand"><strong>S.</strong><div><strong>Sahil Sharma</strong><br /><small>Full-stack developer</small></div></div>
        <nav className="footer-nav">
          <a href="#about">About</a>
          <a href="#projects">Work</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </nav>
        <button className="footer-top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Back to top ↑</button>
      </div>
    </footer>
  );
}
