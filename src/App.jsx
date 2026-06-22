import "./App.css";

export default function App() {
  const skills = ["HTML", "CSS", "JavaScript", "React", "Git", "GitHub"];

  const projects = [
    {
      title: "Personal Portfolio",
      desc: "Responsive portfolio built using React."
    },
    {
      title: "To-Do App",
      desc: "Task manager using JavaScript and Local Storage."
    },
    {
      title: "Bouncing Balls",
      desc: "Interactive canvas animation with collisions."
    }
  ];

  return (
    <div className="app">
      <header className="navbar">
        <h2>Ellen Joy</h2>

        <nav>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section className="hero">
        <p className="tag">HELLO, I'M</p>
        <h1>Ellen Joy</h1>

        

        <p className="intro">
          A passionate Computer Science and Engineering student with a keen interest in web development and software engineering.
I enjoy turning creative ideas into responsive, user-friendly web applications while continuously expanding my technical skills.
I'm always excited to learn new technologies, collaborate on innovative projects, and build solutions that create a meaningful impact.
        </p>

        <a href="#projects" className="btn">
          View Projects
        </a>
      </section>

      <section id="about" className="section">
        <h2>About Me</h2>
        <p>
          I'm currently pursuing my Bachelor of Technology (B.Tech.) in 
          Computer Science and Engineering at St. Joseph's College of Engineering and 
          Technology, Palai. I have a strong passion for technology, software development, 
          and continuous learning. I enjoy building responsive web applications and exploring new programming 
          languages, frameworks, and tools to strengthen my technical skills. I am always eager to take on new 
          challenges, work on innovative projects, and gain practical experience through hands-on learning.
           My goal is to grow as a software developer while creating meaningful, efficient, 
           and user-friendly digital 
           solutions that make a positive impact.
        </p>
      </section>

      <section id="skills" className="section">
        <h2>Skills</h2>

        <div className="skills">
          {skills.map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>
      </section>

      <section id="projects" className="section">
        <h2>Projects</h2>

        <div className="cards">
          {projects.map((project) => (
            <div className="card" key={project.title}>
              <h3>{project.title}</h3>
              <p>{project.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="section">
  <h2>Contact</h2>

  <p>
    📧 <a href="mailto:ellenjoy2028@cs.sjcetpalai.ac.in">
      Email Me
    </a>
  </p>

  <p>
    💻 <a
      href="https://github.com/ellen4555"
      target="_blank"
      rel="noopener noreferrer"
    >
      Visit My GitHub
    </a>
  </p>

  <p>
    🔗 <a
      href="https://www.linkedin.com/in/ellen-joy-4bb2a5328?utm_source=share_via&utm_content=profile&utm_medium=member_android"
      target="_blank"
      rel="noopener noreferrer"
    >
      Visit My LinkedIn
    </a>
  </p>
</section>
      <footer>© 2026 Ellen Joy</footer>
    </div>
  );
}