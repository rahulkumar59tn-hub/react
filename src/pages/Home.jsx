function Home() {
  return (
    <section className="home" id="home">
      <div className="home-content">
        <h1>
          HI i am  <span>Rahul</span>
        </h1>

        <h3>Junior Front-End Developer</h3>

        <p>
          I am a B.Sc. Computer Science graduate with knowledge in HTML, CSS
          and JavaScript. I enjoy building responsive websites and solving
          real-world problems.
        </p>

        <div className="buttons">
          <a href="#contact" className="btn">Hire Me</a>
          <a href="#projects" className="btn btn-outline">View Projects</a>
        </div>

        <div className="social-links">
          <a href="https://github.com/" target="_blank" rel="noreferrer">
            <i className="fab fa-github"></i>
          </a>
          <a href="https://linkedin.com/" target="_blank" rel="noreferrer">
            <i className="fab fa-linkedin"></i>
          </a>
          <a href="https://youtube.com/" target="_blank" rel="noreferrer">
            <i className="fab fa-youtube"></i>
          </a>
          <a href="mailto:rahulranjithkumar6383@gmail.com">
            <i className="fas fa-envelope"></i>
          </a>
        </div>
      </div>

      <div className="home-image">
        <img
          src="../public/0.9.png"
          alt="Rahul Profile Photo"
          onError={(e) => (e.target.style.display = "none")}
        />
      </div>
    </section>
  );
}

export default Home;